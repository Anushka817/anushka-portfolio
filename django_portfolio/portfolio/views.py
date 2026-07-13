import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from .models import ContactMessage

@csrf_exempt
@require_http_methods(["POST"])
def contact_submit_view(request):
    """
    API endpoint to handle portfolio contact form submissions.
    Saves message data to the SQLite database.
    """
    try:
        data = json.loads(request.body)
    except (json.JSONDecodeError, TypeError):
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON request payload."
        }, status=400)

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    subject = data.get("subject", "").strip()
    message = data.get("message", "").strip()

    if not name or not email or not subject or not message:
        return JsonResponse({
            "success": False,
            "message": "All fields (name, email, subject, message) are required."
        }, status=400)

    # Validate email address format
    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse({
            "success": False,
            "message": "Please enter a valid email address."
        }, status=400)

    try:
        # Create and save database record
        new_msg = ContactMessage.objects.create(
            name=name,
            email=email,
            subject=subject,
            message=message
        )
        return JsonResponse({
            "success": True,
            "message": "Message stored successfully in Django SQLite database!",
            "id": new_msg.id
        })
    except Exception as e:
        return JsonResponse({
            "success": False,
            "message": f"Server database error: {str(e)}"
        }, status=500)
