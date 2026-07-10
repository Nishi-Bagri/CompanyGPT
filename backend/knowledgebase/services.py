import PyPDF2

from .models import KnowledgeDocument


def upload_document(serializer):

    document = serializer.save()

    reader = PyPDF2.PdfReader(document.document)

    extracted_text = ""

    for page in reader.pages:

        text = page.extract_text()

        if text:
            extracted_text += text + "\n"

    document.extracted_text = extracted_text

    document.save()

    return document