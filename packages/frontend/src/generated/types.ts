/* eslint-disable */
// @ts-nocheck
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export interface Scalars {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: unknown; output: unknown; }
}

export type AlertCondition =
  | 'ABOVE'
  | 'BELOW';

export interface AlertFired {
  __typename?: 'AlertFired';
  condition: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  symbol: Scalars['String']['output'];
  value: Scalars['Float']['output'];
}

export interface AlertType {
  __typename?: 'AlertType';
  active: Scalars['Boolean']['output'];
  coinId?: Maybe<Scalars['String']['output']>;
  condition: AlertCondition;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  symbol: Scalars['String']['output'];
  triggeredAt?: Maybe<Scalars['DateTime']['output']>;
  value: Scalars['Float']['output'];
}

export interface AuthInput {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
}

export interface AuthResponse {
  __typename?: 'AuthResponse';
  accessToken: Scalars['String']['output'];
  refreshToken: Scalars['String']['output'];
  telegramChatId?: Maybe<Scalars['String']['output']>;
  user: UserType;
}

export interface Candle {
  __typename?: 'Candle';
  close: Scalars['Float']['output'];
  high: Scalars['Float']['output'];
  low: Scalars['Float']['output'];
  open: Scalars['Float']['output'];
  time: Scalars['Float']['output'];
  volume: Scalars['Float']['output'];
}

export interface Coin {
  __typename?: 'Coin';
  ath?: Maybe<Scalars['Float']['output']>;
  atl?: Maybe<Scalars['Float']['output']>;
  circulatingSupply?: Maybe<Scalars['Float']['output']>;
  /** How many % currently in circulation */
  circulatingSupplyPercentage?: Maybe<Scalars['Float']['output']>;
  currentPrice?: Maybe<Scalars['Float']['output']>;
  fdv?: Maybe<Scalars['Float']['output']>;
  high24h?: Maybe<Scalars['Float']['output']>;
  id: Scalars['ID']['output'];
  image?: Maybe<Scalars['String']['output']>;
  isFavorite?: Maybe<Scalars['Boolean']['output']>;
  /** Volume to market cap ratio */
  liquidityIndex?: Maybe<Scalars['Float']['output']>;
  low24h?: Maybe<Scalars['Float']['output']>;
  marketCap?: Maybe<Scalars['Float']['output']>;
  marketCapChangePercentage24h?: Maybe<Scalars['Float']['output']>;
  marketCapRank?: Maybe<Scalars['Float']['output']>;
  maxSupply?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  priceChangePercentage1h?: Maybe<Scalars['Float']['output']>;
  priceChangePercentage7d?: Maybe<Scalars['Float']['output']>;
  priceChangePercentage24h?: Maybe<Scalars['Float']['output']>;
  sparkline?: Maybe<Array<Scalars['Float']['output']>>;
  symbol: Scalars['String']['output'];
  totalSupply?: Maybe<Scalars['Float']['output']>;
  volatility?: Maybe<Scalars['Float']['output']>;
  volume24h?: Maybe<Scalars['Float']['output']>;
}

export interface CoinFilterInput {
  maxChange1h?: InputMaybe<Scalars['Float']['input']>;
  maxChange7d?: InputMaybe<Scalars['Float']['input']>;
  maxChange24h?: InputMaybe<Scalars['Float']['input']>;
  maxLiquidity?: InputMaybe<Scalars['Float']['input']>;
  maxMarketCap?: InputMaybe<Scalars['Float']['input']>;
  maxMarketCapChange?: InputMaybe<Scalars['Float']['input']>;
  maxVolatility?: InputMaybe<Scalars['Float']['input']>;
  maxVolume24h?: InputMaybe<Scalars['Float']['input']>;
  minChange1h?: InputMaybe<Scalars['Float']['input']>;
  minChange7d?: InputMaybe<Scalars['Float']['input']>;
  minChange24h?: InputMaybe<Scalars['Float']['input']>;
  minLiquidity?: InputMaybe<Scalars['Float']['input']>;
  minMarketCap?: InputMaybe<Scalars['Float']['input']>;
  minMarketCapChange?: InputMaybe<Scalars['Float']['input']>;
  minVolatility?: InputMaybe<Scalars['Float']['input']>;
  minVolume24h?: InputMaybe<Scalars['Float']['input']>;
  onlyFavorites?: InputMaybe<Scalars['Boolean']['input']>;
}

export interface CoinPaginationInput {
  limit?: Scalars['Int']['input'];
  page?: Scalars['Int']['input'];
}

export interface CoinSortInput {
  field: Scalars['String']['input'];
  order: SortOrder;
}

export interface EconomicEvent {
  __typename?: 'EconomicEvent';
  country: Scalars['String']['output'];
  date: Scalars['DateTime']['output'];
  forecast?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  impact: Scalars['String']['output'];
  previous?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
}

export interface GlobalMacro {
  __typename?: 'GlobalMacro';
  dxy?: Maybe<Scalars['Float']['output']>;
  fearAndGreedIndex?: Maybe<Scalars['Int']['output']>;
  gold?: Maybe<Scalars['Float']['output']>;
  nasdaq?: Maybe<Scalars['Float']['output']>;
  oil?: Maybe<Scalars['Float']['output']>;
  russell?: Maybe<Scalars['Float']['output']>;
  sp500?: Maybe<Scalars['Float']['output']>;
  updatedAt: Scalars['DateTime']['output'];
}

export interface Mutation {
  __typename?: 'Mutation';
  addNewsSource: NewsSource;
  createAlert: AlertType;
  deleteAlert: Scalars['Boolean']['output'];
  deleteNewsSource: Scalars['Boolean']['output'];
  login: AuthResponse;
  logout: Scalars['Boolean']['output'];
  refreshTokens: AuthResponse;
  register: AuthResponse;
  setTelegramChatId: Scalars['Boolean']['output'];
  toggleFavorite: Scalars['Boolean']['output'];
  toggleNewsSource: NewsSource;
}


export interface MutationAddNewsSourceArgs {
  name: Scalars['String']['input'];
  url: Scalars['String']['input'];
}


export interface MutationCreateAlertArgs {
  coinId: Scalars['String']['input'];
  condition: AlertCondition;
  value: Scalars['Float']['input'];
}


export interface MutationDeleteAlertArgs {
  id: Scalars['String']['input'];
}


export interface MutationDeleteNewsSourceArgs {
  id: Scalars['ID']['input'];
}


export interface MutationLoginArgs {
  input: AuthInput;
}


export interface MutationRefreshTokensArgs {
  refreshToken: Scalars['String']['input'];
  userId: Scalars['String']['input'];
}


export interface MutationRegisterArgs {
  input: AuthInput;
}


export interface MutationSetTelegramChatIdArgs {
  chatId?: InputMaybe<Scalars['String']['input']>;
}


export interface MutationToggleFavoriteArgs {
  coinId: Scalars['String']['input'];
}


export interface MutationToggleNewsSourceArgs {
  id: Scalars['ID']['input'];
}

export interface NewsSource {
  __typename?: 'NewsSource';
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  url: Scalars['String']['output'];
}

export interface PaginatedCoins {
  __typename?: 'PaginatedCoins';
  items: Array<Coin>;
  totalCount: Scalars['Int']['output'];
}

export interface Query {
  __typename?: 'Query';
  alerts: Array<AlertType>;
  askAI: Scalars['String']['output'];
  chartableSymbols: Array<Scalars['String']['output']>;
  coinKlines: Array<Candle>;
  getCoins: PaginatedCoins;
  getEconomicCalendar: Array<EconomicEvent>;
  getGlobalMacro: GlobalMacro;
  getNewsSources: Array<NewsSource>;
  me: UserType;
}


export interface QueryAskAiArgs {
  coinId: Scalars['String']['input'];
  question: Scalars['String']['input'];
}


export interface QueryChartableSymbolsArgs {
  symbols: Array<Scalars['String']['input']>;
}


export interface QueryCoinKlinesArgs {
  interval: Scalars['String']['input'];
  symbol: Scalars['String']['input'];
}


export interface QueryGetCoinsArgs {
  filter?: InputMaybe<CoinFilterInput>;
  pagination?: InputMaybe<CoinPaginationInput>;
  sort?: InputMaybe<CoinSortInput>;
}

export type SortOrder =
  | 'ASC'
  | 'DESC';

export interface Subscription {
  __typename?: 'Subscription';
  alertFired: AlertFired;
}

export interface UserType {
  __typename?: 'UserType';
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  telegramChatId?: Maybe<Scalars['String']['output']>;
}
