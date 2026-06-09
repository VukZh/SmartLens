-- CreateTable
CREATE TABLE "GlobalMacro" (
    "id" TEXT NOT NULL DEFAULT 'singleton',
    "fearAndGreedIndex" INTEGER,
    "sp500" DOUBLE PRECISION,
    "nasdaq" DOUBLE PRECISION,
    "russell" DOUBLE PRECISION,
    "dxy" DOUBLE PRECISION,
    "gold" DOUBLE PRECISION,
    "oil" DOUBLE PRECISION,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GlobalMacro_pkey" PRIMARY KEY ("id")
);
