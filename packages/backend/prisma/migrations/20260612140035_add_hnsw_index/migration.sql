CREATE INDEX news_embeddings_hnsw_idx ON "News" USING hnsw (embeddings vector_cosine_ops);
