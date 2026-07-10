from rest_framework import serializers
from .models import Employee

class LoginSerializer(serializers.Serializer):
    employee_id = serializers.IntegerField(required=True)
    password = serializers.CharField(
        required=True,
        write_only=True,
        style={"input_type": "password"},
    )

    def validate_employee_id(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Employee ID must be greater than zero."
            )
        return value

    def validate_password(self, value):
        if len(value) < 6:
            raise serializers.ValidationError(
                "Password must be at least 6 characters long."
            )
        return value
    

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = (
            "employee_id",
            "first_name",
            "last_name",
            "email",
            "department",
            "designation",
            "phone_number",
        )