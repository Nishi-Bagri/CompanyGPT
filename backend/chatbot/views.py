from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .models import Chat
from .serializers import ChatSerializer

from .services import create_chat

class ChatAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = ChatSerializer(data=request.data)

        if serializer.is_valid():

            question = serializer.validated_data["question"]

            chat = create_chat(request.user, question)

            return Response(
                {
                    "success" : True,
                    "message" : "Chat saved successfully.",
                    "data" : ChatSerializer(chat).data,
                },
                status=status.HTTP_201_CREATED,
            )
        
        return Response(
            {
                "success" : False,
                "errors" : serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

class ChatHistoryAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        chats = Chat.objects.filter(employee=request.user)

        serializer = ChatSerializer(chats, many=True)

        return Response(
            {
                "success" : True,
                "data" : serializer.data,
            },
            status=status.HTTP_200_OK,
        )
    