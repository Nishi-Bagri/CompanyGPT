from openai import  OpenAI
from .models import Chat
from django.conf import settings

from knowledgebase.models import KnowledgeDocument

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=settings.OPENROUTER_API_KEY,
)

def create_chat(employee, question):

    try:

        documents = KnowledgeDocument.objects.all()

        context = "\n\n".join(
            doc.extracted_text
            for doc in documents
            if doc.extracted_text
        )

        completion = client.chat.completions.create(
            model="google/gemma-4-26b-a4b-it:free",
             messages=[
                {
                    "role": "system",
                    "content": f"""
            You are CompanyGPT.

            Answer ONLY using the company documents below.

            If the answer is not available in the documents, reply:

            "I couldn't find that information in the company documents."

            Company Documents:

            {context}
                                """
                            },
                            {
                                "role": "user",
                                "content": question
                            }
                        ],
                    )

        ai_response = completion.choices[0].message.content

        chat = Chat.objects.create(
            employee=employee,
            question=question,
            response = ai_response
        )

        return chat

    except Exception as e:
        raise Exception(f"AI Service Error: {str(e)}")
