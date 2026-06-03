interface MarketDataInfo {
  price: number;
  marketCap?: number;
  volume24h?: number;
  priceChange24h?: number;
  priceChangePercentage24h?: number;
  marketCapRank?: number;
  high24h?: number;
  low24h?: number;
}

export interface CoinInfo {
  id: string;
  symbol: string;
  name: string;
  image?: string;
  totalSupply?: number;
  circulatingSupply?: number;
  ath?: number;
  atl?: number;
  latestMarketData?: MarketDataInfo|null;
}

export interface User {
  id: string;
  email: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export * from './generated/prisma/client.js'
