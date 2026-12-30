const { QdrantVectorStore } = require("@langchain/qdrant");
const { OllamaEmbeddings } = require("@langchain/community/embeddings/ollama");

async function deleteFileFromStore(path) {
  try {
    const embeddings = new OllamaEmbeddings({
      model: "nomic-embed-text",
      baseUrl: "http://ollama:11434"
    });
  
    const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
      url: "http://qdrant:6333",
      collectionName: "documents_collection"
    });
    
    const filter = { must: [{ key: "metadata.path", match: { value: path }}]}
    
    vectorStore.client.delete("documents_collection", { filter });
  } catch (e) {
    console.error(e)
  }
};

await deleteFileFromStore(this.getInputData()[0].json.path);

return this.getInputData();