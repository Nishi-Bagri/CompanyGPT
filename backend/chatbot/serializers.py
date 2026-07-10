from rest_framework import serializers
from .models import Chat


class ChatSerializer(serializers.ModelSerializer):

    class Meta:
        model = Chat
        fields = (
            "id",
            "question",
            "response",
            "created_at",
        )
        read_only_fields = (
            "id",
            "response",
            "created_at",
        )