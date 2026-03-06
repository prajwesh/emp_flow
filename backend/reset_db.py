import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'project.settings')
django.setup()

from django.db import connection

with connection.cursor() as cursor:
    cursor.execute("DROP DATABASE employee_portal_db")
    cursor.execute("CREATE DATABASE employee_portal_db")
