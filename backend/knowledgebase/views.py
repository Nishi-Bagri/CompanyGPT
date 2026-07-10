from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from .serializers import KnowledgeDocumentSerializer

from .services import upload_document

class UploadDocumentAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = KnowledgeDocumentSerializer(data=request.data)

        if serializer.is_valid():

            document = upload_document(serializer)

            return Response(
                {
                    "success": True,
                    "message" : "Document uploaded successfully.",
                    "data" : KnowledgeDocumentSerializer(document).data,
                },
                status=status.HTTP_201_CREATED,
            )
        
        return Response(
            {
                "success": False,
                "message" : "Validation Failed.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )
