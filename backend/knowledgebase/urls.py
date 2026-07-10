from django.urls import path
from .views import UploadDocumentAPIView

urlpatterns = [
    path("upload/", UploadDocumentAPIView.as_view(), name="upload-document",),
]