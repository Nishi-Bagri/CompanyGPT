from django.db import models


class KnowledgeDocument(models.Model):

    title = models.CharField(max_length=255)

    description = models.TextField(blank=True)

    document = models.FileField(
        upload_to="knowledgebase/"
    )

    extracted_text = models.TextField(
        blank=True
    )

    uploaded_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        ordering = ["-uploaded_at"]

    def __str__(self):
        return self.title
