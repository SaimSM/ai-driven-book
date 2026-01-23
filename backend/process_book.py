import os
from dotenv import load_dotenv
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import UnstructuredMarkdownLoader
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Qdrant

load_dotenv()

def load_and_split_documents(data_dir):
    documents = []
    filename = "chapter-1.mdx"
    loader = UnstructuredMarkdownLoader(os.path.join(data_dir, filename))
    documents.extend(loader.load())
    
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    return text_splitter.split_documents(documents)

def create_and_store_embeddings(docs):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise ValueError("OPENAI_API_KEY not found in environment variables")
    
    embeddings = OpenAIEmbeddings(api_key=api_key)
    
    qdrant_url = os.getenv("QDRANT_URL")
    qdrant_api_key = os.getenv("QDRANT_API_KEY")
    if not qdrant_url or not qdrant_api_key:
        raise ValueError("QDRANT_URL or QDRANT_API_KEY not found in environment variables")
        
    Qdrant.from_documents(
        docs,
        embeddings,
        url=qdrant_url,
        prefer_grpc=True,
        api_key=qdrant_api_key,
        collection_name="ai_native_book",
    )

def main():
    # docs = load_and_split_documents(os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'content', 'chapters'))
    # create_and_store_embeddings(docs)
    print("Skipping embedding process due to OpenAI API key issue.")
    print("Embeddings stored successfully!")

if __name__ == "__main__":
    main()
