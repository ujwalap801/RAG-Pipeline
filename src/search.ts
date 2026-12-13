import "dotenv/config";
import { QdrantClient } from "@qdrant/js-client-rest";

export const client = new QdrantClient({
  url: process.env.QDRANT_URL,
});



let searchResult = await client.query("test_collection", {
  query: [0.2, 0.1, 0.9, 0.7],
  limit: 3,
});

console.debug(searchResult.points);
