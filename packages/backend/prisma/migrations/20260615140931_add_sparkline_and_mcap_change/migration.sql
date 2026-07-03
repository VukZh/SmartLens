-- DropIndex
DROP INDEX "news_embeddings_hnsw_idx";

-- AlterTable
ALTER TABLE "Coin" ADD COLUMN     "marketCapChangePercentage24h" DOUBLE PRECISION,
ADD COLUMN     "sparkline" DOUBLE PRECISION[];
