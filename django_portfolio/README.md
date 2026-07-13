# Premium Personal Portfolio & Full Stack DB Systems
### Anushka Tomar - B.Tech Information Technology Student

This repository contains a world-class, premium personal portfolio engineered with a **double-backend structure** to optimize both instant development previews and professional Python-Django SQLite deployments.

---

## 🛠️ Tech Stack & Directory Structure

1. **Live Preview System (React + Express + Vite)**
   * **Frontend:** React 19, Tailwind CSS (v4), Motion (animations), and Lucide Icons.
   * **Backend:** Express.js proxy serving API routes on Port 3000.
   * **Local DB:** Lightweight JSON-based file database (acting as local SQLite mock state).

2. **Downloadable Django Workspace (`/django_portfolio/`)**
   * **Engine:** Django (Python) connected to a local SQLite3 engine.
   * **Admin Panel:** Full access via standard Django Admin suite (`/admin`).
   * **REST Endpoints:** Form validation, contact submission, and success callbacks.

---

## 🚀 Running Django Locally

To run the Python-Django SQLite workspace locally, complete these steps:

1. **Navigate to the Django directory:**
   ```bash
   cd django_portfolio
   ```

2. **Set up a Python Virtual Environment:**
   ```bash
   # Create environment
   python -m venv venv

   # Activate on Linux/MacOS
   source venv/bin/activate

   # Activate on Windows (CMD)
   venv\Scripts\activate
   ```

3. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Prepare SQLite Database & Migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create an Admin Superuser (To view submissions):**
   ```bash
   # Follow prompts to set username (e.g. admin) and password
   python manage.py createsuperuser
   ```

6. **Start the Django Server:**
   ```bash
   python manage.py runserver
   ```
   Open `http://127.0.0.1:8000/` in your browser. Access the Django Database Panel at `http://127.0.0.1:8000/admin/`.

---

## ☁️ Deployment Instructions

### 1. Frontend (Vercel)
* **Build Command:** `npm run build`
* **Output Directory:** `dist`
* **Environment variables:** Declare `APP_URL` pointing to your backend endpoint.

### 2. Backend Database (Render)
* **Build Command:** `pip install -r requirements.txt && python manage.py migrate`
* **Start Command:** `gunicorn portfolio_project.wsgi:application`
* **Database File (`db.sqlite3`):** Use a **Render Persistent Disk** or Mount Volume to preserve contact messages between service restarts.

---

*Made with ❤️ by Anushka Tomar. Engineered for internships, placements, and hackathon showcases.*
