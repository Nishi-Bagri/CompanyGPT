from django.db import models
from django.contrib.auth.models import AbstractUser

class Employee(AbstractUser):
    employee_id = models.PositiveIntegerField(unique=True, null=True, blank=True)
    department = models.CharField(max_length=100)
    designation = models.CharField(max_length=100)
    phone_number = models.CharField(max_length=15, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.employee_id} - {self.first_name} {self.last_name}"
    

    class Meta:
        verbose_name = "Employee"
        verbose_name_plural = "Employees"