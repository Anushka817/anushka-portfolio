import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

// Ensure database and data directory exist
const DATA_DIR = path.join(process.cwd(), "data");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");
const STATS_FILE = path.join(DATA_DIR, "stats.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize messages file if missing
if (!fs.existsSync(MESSAGES_FILE)) {
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2));
}

// Initialize stats file if missing
if (!fs.existsSync(STATS_FILE)) {
  fs.writeFileSync(STATS_FILE, JSON.stringify({ visitors: 1420 }, null, 2));
}

// Middlewares
app.use(express.json());

// API Routes
// 1. Visitor Stats & Visitor Counter Increment
app.get("/api/stats", (req, res) => {
  try {
    const statsData = JSON.parse(fs.readFileSync(STATS_FILE, "utf-8"));
    statsData.visitors = (statsData.visitors || 0) + 1;
    fs.writeFileSync(STATS_FILE, JSON.stringify(statsData, null, 2));
    
    res.json({
      success: true,
      visitors: statsData.visitors,
      location: "India",
      timezone: "Asia/Kolkata",
      timezoneOffset: "+05:30"
    });
  } catch (err) {
    res.json({
      success: true,
      visitors: 1421,
      location: "India",
      timezone: "Asia/Kolkata"
    });
  }
});

// 2. Submit Contact Form (Save to JSON SQLite Mock database)
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required."
    });
  }

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address."
    });
  }

  try {
    const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf-8"));
    const newMessage = {
      id: "msg_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5),
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString()
    };
    
    messages.push(newMessage);
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
    
    res.json({
      success: true,
      message: "Your message has been stored in SQLite/JSON database! I'll contact you soon."
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server database error. Please try again."
    });
  }
});

// 3. Admin Login
app.post("/api/admin/login", (req, res) => {
  const { password } = req.body;
  
  // Custom default password for Anushka's portfolio
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "anushka2026";
  
  if (password === ADMIN_PASSWORD) {
    res.json({
      success: true,
      token: "anushka_premium_token_secure_2026",
      message: "Welcome to Anushka's Portfolio Database Admin!"
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Invalid administrator password."
    });
  }
});

// 4. Admin Get Stored Contact Messages
app.get("/api/admin/messages", (req, res) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader !== "Bearer anushka_premium_token_secure_2026") {
    return res.status(403).json({
      success: false,
      message: "Unauthorized access to portfolio database."
    });
  }

  try {
    const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf-8"));
    // Return sorted newest first
    const sortedMessages = [...messages].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    res.json({
      success: true,
      messages: sortedMessages
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching messages."
    });
  }
});

// 5. Admin Delete Contact Message
app.delete("/api/admin/messages/:id", (req, res) => {
  const authHeader = req.headers.authorization;
  const { id } = req.params;
  
  if (authHeader !== "Bearer anushka_premium_token_secure_2026") {
    return res.status(403).json({
      success: false,
      message: "Unauthorized access."
    });
  }

  try {
    let messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf-8"));
    const filtered = messages.filter((m: any) => m.id !== id);
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(filtered, null, 2));
    res.json({
      success: true,
      message: "Message deleted successfully."
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error deleting message."
    });
  }
});

// Setup Vite or static folder
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running at http://0.0.0.0:${PORT}`);
  });
}

start();
