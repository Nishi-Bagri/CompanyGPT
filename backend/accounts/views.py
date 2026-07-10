from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated

from .serializers import LoginSerializer, ProfileSerializer
from .models import Employee

class LoginAPIView(APIView):

    def post(self, request):

        serializer = LoginSerializer(data=request.data)

        if serializer.is_valid():

            employee_id = serializer.validated_data["employee_id"]
            password = serializer.validated_data["password"]

            employee = Employee.objects.filter(
                employee_id = employee_id
            ).first()

            if not employee:
                return Response(
                    {
                        "success" : False,
                        "message" : "Employee not found."
                    },
                    status=status.HTTP_404_NOT_FOUND
                )
            
            if not employee.check_password(password):
                return Response(
                    {
                        "success" : False,
                        "message" : "Invalid password."
                    },
                    status=status.HTTP_401_UNAUTHORIZED
                )
            
            refresh = RefreshToken.for_user(employee)
            access_token = str(refresh.access_token)
            refresh_token = str(refresh)
        
            return Response(
                {
                    "success": True,
                    "message": "Login Successful.",
                    "data": {
                        "employee_id": employee.employee_id,
                        "first_name": employee.first_name,
                        "last_name": employee.last_name,
                        "department": employee.department,
                        "designation": employee.designation,
                        "access_token": access_token,
                        "refresh_token": refresh_token,
                    },
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            {
                "success": False,
                "message": "Validation Failed.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

class ProfileAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        serializer = ProfileSerializer(request.user)

        return Response(
            {
                "success": True,
                "message" : "Profile fetched successfully.",
                "data" : serializer.data,
            },
            status=status.HTTP_200_OK,
        )