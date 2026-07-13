from django.urls import path
from .views import contact_submit_view

urlpatterns = [
    path('contact', contact_submit_view, name='contact_submit'),
]
