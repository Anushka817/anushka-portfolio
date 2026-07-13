from django.contrib import admin
from .models import ContactMessage

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'timestamp')
    list_filter = ('timestamp',)
    search_fields = ('name', 'email', 'subject', 'message')
    readonly_fields = ('timestamp',)
    ordering = ('-timestamp',)

    # Customize admin headers
    admin.site.site_header = "Anushka Tomar Portfolio Database Admin"
    admin.site.site_title = "Anushka Tomar Admin Portal"
    admin.site.index_title = "Contact Messages Database Log"
