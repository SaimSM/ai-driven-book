import os
from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
import qdrant_client
from langchain_community.vectorstores import Qdrant
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

load_dotenv()

app = FastAPI()

class ChatRequest(BaseModel):
    question: str
    session_id: str  # Assuming you'll want to track chat sessions

# Initialize OpenAI and Qdrant clients
embeddings = OpenAIEmbeddings(api_key=os.getenv("OPENAI_API_KEY"))
qdrant_url = os.getenv("QDRANT_URL")
qdrant_api_key = os.getenv("QDRANT_API_KEY")

client = qdrant_client.QdrantClient(
    url=qdrant_url, 
    api_key=qdrant_api_key,
)

qdrant_client = Qdrant(
    client=client, 
    collection_name="ai_native_book", 
    embeddings=embeddings,
)

retriever = qdrant_client.as_retriever()

# Define the prompt template
template = """Answer the question based only on the following context:
{context}

Question: {question}
"""
prompt = PromptTemplate.from_template(template)

# Initialize the language model
llm = ChatOpenAI(temperature=0, model="gpt-3.5-turbo", api_key=os.getenv("OPENAI_API_KEY"))


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.post("/chat")
async def chat(request: ChatRequest):
    """
    Receives a question, retrieves relevant context from Qdrant,
    and uses OpenAI to generate an answer.
    """

    rag_chain = (
        {"context": retriever, "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )

    response = rag_chain.invoke(request.question)
    
    # Here you would typically save the chat history to the database
    # For now, we'll just return the response
    
    return {"session_id": request.session_id, "response": response}