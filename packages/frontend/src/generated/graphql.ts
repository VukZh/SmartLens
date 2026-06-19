/* eslint-disable */
// @ts-nocheck
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { gql } from '@apollo/client/core';
import * as ApolloReactCommon from '@apollo/client/react';
import * as ApolloReactHooks from '@apollo/client/react';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
const defaultOptions = {} as const;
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

export interface AuthInput {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
}

export interface AuthResponse {
  accessToken: Scalars['String']['output'];
  refreshToken: Scalars['String']['output'];
  user: UserType;
}

export interface Coin {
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
  maxVolatility?: InputMaybe<Scalars['Float']['input']>;
  maxVolume24h?: InputMaybe<Scalars['Float']['input']>;
  minChange1h?: InputMaybe<Scalars['Float']['input']>;
  minChange7d?: InputMaybe<Scalars['Float']['input']>;
  minChange24h?: InputMaybe<Scalars['Float']['input']>;
  minLiquidity?: InputMaybe<Scalars['Float']['input']>;
  minMarketCap?: InputMaybe<Scalars['Float']['input']>;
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
  country: Scalars['String']['output'];
  date: Scalars['DateTime']['output'];
  forecast?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  impact: Scalars['String']['output'];
  previous?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
}

export interface GlobalMacro {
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
  addNewsSource: NewsSource;
  deleteNewsSource: Scalars['Boolean']['output'];
  login: AuthResponse;
  logout: Scalars['Boolean']['output'];
  refreshTokens: AuthResponse;
  register: AuthResponse;
  toggleFavorite: Scalars['Boolean']['output'];
  toggleNewsSource: NewsSource;
}


export interface MutationAddNewsSourceArgs {
  name: Scalars['String']['input'];
  url: Scalars['String']['input'];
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


export interface MutationToggleFavoriteArgs {
  coinId: Scalars['String']['input'];
}


export interface MutationToggleNewsSourceArgs {
  id: Scalars['ID']['input'];
}

export interface NewsSource {
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  url: Scalars['String']['output'];
}

export interface Query {
  askAI: Scalars['String']['output'];
  getCoins: Array<Coin>;
  getEconomicCalendar: Array<EconomicEvent>;
  getGlobalMacro: GlobalMacro;
  getNewsSources: Array<NewsSource>;
  me: UserType;
}


export interface QueryAskAiArgs {
  coinId: Scalars['String']['input'];
  question: Scalars['String']['input'];
}


export interface QueryGetCoinsArgs {
  filter?: InputMaybe<CoinFilterInput>;
  pagination?: InputMaybe<CoinPaginationInput>;
  sort?: InputMaybe<CoinSortInput>;
}

export enum SortOrder {
  Asc = 'ASC',
  Desc = 'DESC'
}

export interface UserType {
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
}

export interface AuthInput {
  email: string;
  password: string;
}

export interface CoinFilterInput {
  maxChange1h?: number | null | undefined;
  maxChange7d?: number | null | undefined;
  maxChange24h?: number | null | undefined;
  maxLiquidity?: number | null | undefined;
  maxMarketCap?: number | null | undefined;
  maxVolatility?: number | null | undefined;
  maxVolume24h?: number | null | undefined;
  minChange1h?: number | null | undefined;
  minChange7d?: number | null | undefined;
  minChange24h?: number | null | undefined;
  minLiquidity?: number | null | undefined;
  minMarketCap?: number | null | undefined;
  minVolatility?: number | null | undefined;
  minVolume24h?: number | null | undefined;
  onlyFavorites?: boolean | null | undefined;
}

export interface CoinPaginationInput {
  limit?: number;
  page?: number;
}

export interface CoinSortInput {
  field: string;
  order: SortOrder;
}

export type SortOrder =
  | 'ASC'
  | 'DESC';

export type AddNewsSourceMutationVariables = Exact<{
  name: string;
  url: string;
}>;


export interface AddNewsSourceMutation { addNewsSource: { id: string } }

export type AskAiQueryVariables = Exact<{
  question: string;
  coinId: string;
}>;


export interface AskAiQuery { askAI: string }

export type DeleteNewsSourceMutationVariables = Exact<{
  id: string | number;
}>;


export interface DeleteNewsSourceMutation { deleteNewsSource: boolean }

export type GetCoinsQueryVariables = Exact<{
  pagination?: CoinPaginationInput | null | undefined;
  filter?: CoinFilterInput | null | undefined;
  sort?: CoinSortInput | null | undefined;
}>;


export interface GetCoinsQuery { getCoins: Array<{ id: string, name: string, symbol: string, image: string | null, marketCapRank: number | null, currentPrice: number | null, priceChangePercentage1h: number | null, priceChangePercentage24h: number | null, priceChangePercentage7d: number | null, marketCap: number | null, volume24h: number | null, fdv: number | null, high24h: number | null, low24h: number | null, liquidityIndex: number | null, circulatingSupplyPercentage: number | null, marketCapChangePercentage24h: number | null, sparkline: Array<number> | null, isFavorite: boolean | null, volatility: number | null }> }

export type GetNewsSourcesQueryVariables = Exact<{ [key: string]: never; }>;


export interface GetNewsSourcesQuery { getNewsSources: Array<{ id: string, name: string, url: string, isActive: boolean }> }

export type LoginMutationVariables = Exact<{
  input: AuthInput;
}>;


export interface LoginMutation { login: { accessToken: string, refreshToken: string, user: { id: string, email: string } } }

export type GetMacroQueryVariables = Exact<{ [key: string]: never; }>;


export interface GetMacroQuery { getGlobalMacro: { dxy: number | null, gold: number | null, oil: number | null, sp500: number | null, russell: number | null, nasdaq: number | null, fearAndGreedIndex: number | null, updatedAt: unknown }, getEconomicCalendar: Array<{ id: string, title: string, country: string, date: unknown, impact: string, forecast: string | null, previous: string | null }> }

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export interface MeQuery { me: { id: string } }

export type RefreshTokenMutationVariables = Exact<{
  refreshToken: string;
  userId: string;
}>;


export interface RefreshTokenMutation { refreshTokens: { accessToken: string, refreshToken: string, user: { id: string, email: string } } }

export type RegisterMutationVariables = Exact<{
  input: AuthInput;
}>;


export interface RegisterMutation { register: { accessToken: string, refreshToken: string, user: { id: string, email: string } } }

export type ToggleFavoriteMutationVariables = Exact<{
  coinId: string;
}>;


export interface ToggleFavoriteMutation { toggleFavorite: boolean }

export type ToggleNewsSourceMutationVariables = Exact<{
  id: string | number;
}>;


export interface ToggleNewsSourceMutation { toggleNewsSource: { id: string, isActive: boolean } }


export const AddNewsSourceDocument = gql`
    mutation AddNewsSource($name: String!, $url: String!) {
  addNewsSource(name: $name, url: $url) {
    id
  }
}
    `;
export type AddNewsSourceMutationFn = ApolloReactCommon.MutationFunction<AddNewsSourceMutation, AddNewsSourceMutationVariables>;

/**
 * __useAddNewsSourceMutation__
 *
 * To run a mutation, you first call `useAddNewsSourceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddNewsSourceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addNewsSourceMutation, { data, loading, error }] = useAddNewsSourceMutation({
 *   variables: {
 *      name: // value for 'name'
 *      url: // value for 'url'
 *   },
 * });
 */
export function useAddNewsSourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AddNewsSourceMutation, AddNewsSourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AddNewsSourceMutation, AddNewsSourceMutationVariables>(AddNewsSourceDocument, options);
      }
export type AddNewsSourceMutationHookResult = ReturnType<typeof useAddNewsSourceMutation>;
export type AddNewsSourceMutationResult = ApolloReactCommon.MutationResult<AddNewsSourceMutation>;
export type AddNewsSourceMutationOptions = ApolloReactCommon.BaseMutationOptions<AddNewsSourceMutation, AddNewsSourceMutationVariables>;
export const AskAiDocument = gql`
    query AskAI($question: String!, $coinId: String!) {
  askAI(question: $question, coinId: $coinId)
}
    `;

/**
 * __useAskAiQuery__
 *
 * To run a query within a React component, call `useAskAiQuery` and pass it any options that fit your needs.
 * When your component renders, `useAskAiQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAskAiQuery({
 *   variables: {
 *      question: // value for 'question'
 *      coinId: // value for 'coinId'
 *   },
 * });
 */
export function useAskAiQuery(baseOptions: ApolloReactHooks.QueryHookOptions<AskAiQuery, AskAiQueryVariables> & ({ variables: AskAiQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AskAiQuery, AskAiQueryVariables>(AskAiDocument, options);
      }
export function useAskAiLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AskAiQuery, AskAiQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AskAiQuery, AskAiQueryVariables>(AskAiDocument, options);
        }
// @ts-ignore
export function useAskAiSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AskAiQuery, AskAiQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AskAiQuery, AskAiQueryVariables>;
export function useAskAiSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AskAiQuery, AskAiQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AskAiQuery | undefined, AskAiQueryVariables>;
export function useAskAiSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AskAiQuery, AskAiQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AskAiQuery, AskAiQueryVariables>(AskAiDocument, options);
        }
export type AskAiQueryHookResult = ReturnType<typeof useAskAiQuery>;
export type AskAiLazyQueryHookResult = ReturnType<typeof useAskAiLazyQuery>;
export type AskAiSuspenseQueryHookResult = ReturnType<typeof useAskAiSuspenseQuery>;
export type AskAiQueryResult = ApolloReactCommon.QueryResult<AskAiQuery, AskAiQueryVariables>;
export const DeleteNewsSourceDocument = gql`
    mutation DeleteNewsSource($id: ID!) {
  deleteNewsSource(id: $id)
}
    `;
export type DeleteNewsSourceMutationFn = ApolloReactCommon.MutationFunction<DeleteNewsSourceMutation, DeleteNewsSourceMutationVariables>;

/**
 * __useDeleteNewsSourceMutation__
 *
 * To run a mutation, you first call `useDeleteNewsSourceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteNewsSourceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteNewsSourceMutation, { data, loading, error }] = useDeleteNewsSourceMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteNewsSourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteNewsSourceMutation, DeleteNewsSourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteNewsSourceMutation, DeleteNewsSourceMutationVariables>(DeleteNewsSourceDocument, options);
      }
export type DeleteNewsSourceMutationHookResult = ReturnType<typeof useDeleteNewsSourceMutation>;
export type DeleteNewsSourceMutationResult = ApolloReactCommon.MutationResult<DeleteNewsSourceMutation>;
export type DeleteNewsSourceMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteNewsSourceMutation, DeleteNewsSourceMutationVariables>;
export const GetCoinsDocument = gql`
    query GetCoins($pagination: CoinPaginationInput, $filter: CoinFilterInput, $sort: CoinSortInput) {
  getCoins(pagination: $pagination, filter: $filter, sort: $sort) {
    id
    name
    symbol
    image
    marketCapRank
    currentPrice
    priceChangePercentage1h
    priceChangePercentage24h
    priceChangePercentage7d
    marketCap
    volume24h
    fdv
    high24h
    low24h
    liquidityIndex
    circulatingSupplyPercentage
    marketCapChangePercentage24h
    sparkline
    isFavorite
    volatility
  }
}
    `;

/**
 * __useGetCoinsQuery__
 *
 * To run a query within a React component, call `useGetCoinsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCoinsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCoinsQuery({
 *   variables: {
 *      pagination: // value for 'pagination'
 *      filter: // value for 'filter'
 *      sort: // value for 'sort'
 *   },
 * });
 */
export function useGetCoinsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetCoinsQuery, GetCoinsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetCoinsQuery, GetCoinsQueryVariables>(GetCoinsDocument, options);
      }
export function useGetCoinsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetCoinsQuery, GetCoinsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetCoinsQuery, GetCoinsQueryVariables>(GetCoinsDocument, options);
        }
// @ts-ignore
export function useGetCoinsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetCoinsQuery, GetCoinsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetCoinsQuery, GetCoinsQueryVariables>;
export function useGetCoinsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetCoinsQuery, GetCoinsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetCoinsQuery | undefined, GetCoinsQueryVariables>;
export function useGetCoinsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetCoinsQuery, GetCoinsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetCoinsQuery, GetCoinsQueryVariables>(GetCoinsDocument, options);
        }
export type GetCoinsQueryHookResult = ReturnType<typeof useGetCoinsQuery>;
export type GetCoinsLazyQueryHookResult = ReturnType<typeof useGetCoinsLazyQuery>;
export type GetCoinsSuspenseQueryHookResult = ReturnType<typeof useGetCoinsSuspenseQuery>;
export type GetCoinsQueryResult = ApolloReactCommon.QueryResult<GetCoinsQuery, GetCoinsQueryVariables>;
export const GetNewsSourcesDocument = gql`
    query GetNewsSources {
  getNewsSources {
    id
    name
    url
    isActive
  }
}
    `;

/**
 * __useGetNewsSourcesQuery__
 *
 * To run a query within a React component, call `useGetNewsSourcesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetNewsSourcesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetNewsSourcesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetNewsSourcesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>(GetNewsSourcesDocument, options);
      }
export function useGetNewsSourcesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>(GetNewsSourcesDocument, options);
        }
// @ts-ignore
export function useGetNewsSourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>;
export function useGetNewsSourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetNewsSourcesQuery | undefined, GetNewsSourcesQueryVariables>;
export function useGetNewsSourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>(GetNewsSourcesDocument, options);
        }
export type GetNewsSourcesQueryHookResult = ReturnType<typeof useGetNewsSourcesQuery>;
export type GetNewsSourcesLazyQueryHookResult = ReturnType<typeof useGetNewsSourcesLazyQuery>;
export type GetNewsSourcesSuspenseQueryHookResult = ReturnType<typeof useGetNewsSourcesSuspenseQuery>;
export type GetNewsSourcesQueryResult = ApolloReactCommon.QueryResult<GetNewsSourcesQuery, GetNewsSourcesQueryVariables>;
export const LoginDocument = gql`
    mutation Login($input: AuthInput!) {
  login(input: $input) {
    accessToken
    refreshToken
    user {
      id
      email
    }
  }
}
    `;
export type LoginMutationFn = ApolloReactCommon.MutationFunction<LoginMutation, LoginMutationVariables>;

/**
 * __useLoginMutation__
 *
 * To run a mutation, you first call `useLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loginMutation, { data, loading, error }] = useLoginMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useLoginMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LoginMutation, LoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<LoginMutation, LoginMutationVariables>(LoginDocument, options);
      }
export type LoginMutationHookResult = ReturnType<typeof useLoginMutation>;
export type LoginMutationResult = ApolloReactCommon.MutationResult<LoginMutation>;
export type LoginMutationOptions = ApolloReactCommon.BaseMutationOptions<LoginMutation, LoginMutationVariables>;
export const GetMacroDocument = gql`
    query GetMacro {
  getGlobalMacro {
    dxy
    gold
    oil
    sp500
    russell
    nasdaq
    fearAndGreedIndex
    updatedAt
  }
  getEconomicCalendar {
    id
    title
    country
    date
    impact
    forecast
    previous
  }
}
    `;

/**
 * __useGetMacroQuery__
 *
 * To run a query within a React component, call `useGetMacroQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMacroQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMacroQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetMacroQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetMacroQuery, GetMacroQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetMacroQuery, GetMacroQueryVariables>(GetMacroDocument, options);
      }
export function useGetMacroLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetMacroQuery, GetMacroQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetMacroQuery, GetMacroQueryVariables>(GetMacroDocument, options);
        }
// @ts-ignore
export function useGetMacroSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<GetMacroQuery, GetMacroQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetMacroQuery, GetMacroQueryVariables>;
export function useGetMacroSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetMacroQuery, GetMacroQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<GetMacroQuery | undefined, GetMacroQueryVariables>;
export function useGetMacroSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetMacroQuery, GetMacroQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetMacroQuery, GetMacroQueryVariables>(GetMacroDocument, options);
        }
export type GetMacroQueryHookResult = ReturnType<typeof useGetMacroQuery>;
export type GetMacroLazyQueryHookResult = ReturnType<typeof useGetMacroLazyQuery>;
export type GetMacroSuspenseQueryHookResult = ReturnType<typeof useGetMacroSuspenseQuery>;
export type GetMacroQueryResult = ApolloReactCommon.QueryResult<GetMacroQuery, GetMacroQueryVariables>;
export const MeDocument = gql`
    query Me {
  me {
    id
  }
}
    `;

/**
 * __useMeQuery__
 *
 * To run a query within a React component, call `useMeQuery` and pass it any options that fit your needs.
 * When your component renders, `useMeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMeQuery({
 *   variables: {
 *   },
 * });
 */
export function useMeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MeQuery, MeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MeQuery, MeQueryVariables>(MeDocument, options);
      }
export function useMeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MeQuery, MeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MeQuery, MeQueryVariables>(MeDocument, options);
        }
// @ts-ignore
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MeQuery, MeQueryVariables>;
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MeQuery | undefined, MeQueryVariables>;
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MeQuery, MeQueryVariables>(MeDocument, options);
        }
export type MeQueryHookResult = ReturnType<typeof useMeQuery>;
export type MeLazyQueryHookResult = ReturnType<typeof useMeLazyQuery>;
export type MeSuspenseQueryHookResult = ReturnType<typeof useMeSuspenseQuery>;
export type MeQueryResult = ApolloReactCommon.QueryResult<MeQuery, MeQueryVariables>;
export const RefreshTokenDocument = gql`
    mutation RefreshToken($refreshToken: String!, $userId: String!) {
  refreshTokens(refreshToken: $refreshToken, userId: $userId) {
    accessToken
    refreshToken
    user {
      id
      email
    }
  }
}
    `;
export type RefreshTokenMutationFn = ApolloReactCommon.MutationFunction<RefreshTokenMutation, RefreshTokenMutationVariables>;

/**
 * __useRefreshTokenMutation__
 *
 * To run a mutation, you first call `useRefreshTokenMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRefreshTokenMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [refreshTokenMutation, { data, loading, error }] = useRefreshTokenMutation({
 *   variables: {
 *      refreshToken: // value for 'refreshToken'
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useRefreshTokenMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RefreshTokenMutation, RefreshTokenMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RefreshTokenMutation, RefreshTokenMutationVariables>(RefreshTokenDocument, options);
      }
export type RefreshTokenMutationHookResult = ReturnType<typeof useRefreshTokenMutation>;
export type RefreshTokenMutationResult = ApolloReactCommon.MutationResult<RefreshTokenMutation>;
export type RefreshTokenMutationOptions = ApolloReactCommon.BaseMutationOptions<RefreshTokenMutation, RefreshTokenMutationVariables>;
export const RegisterDocument = gql`
    mutation Register($input: AuthInput!) {
  register(input: $input) {
    user {
      id
      email
    }
    accessToken
    refreshToken
  }
}
    `;
export type RegisterMutationFn = ApolloReactCommon.MutationFunction<RegisterMutation, RegisterMutationVariables>;

/**
 * __useRegisterMutation__
 *
 * To run a mutation, you first call `useRegisterMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegisterMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerMutation, { data, loading, error }] = useRegisterMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useRegisterMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RegisterMutation, RegisterMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RegisterMutation, RegisterMutationVariables>(RegisterDocument, options);
      }
export type RegisterMutationHookResult = ReturnType<typeof useRegisterMutation>;
export type RegisterMutationResult = ApolloReactCommon.MutationResult<RegisterMutation>;
export type RegisterMutationOptions = ApolloReactCommon.BaseMutationOptions<RegisterMutation, RegisterMutationVariables>;
export const ToggleFavoriteDocument = gql`
    mutation ToggleFavorite($coinId: String!) {
  toggleFavorite(coinId: $coinId)
}
    `;
export type ToggleFavoriteMutationFn = ApolloReactCommon.MutationFunction<ToggleFavoriteMutation, ToggleFavoriteMutationVariables>;

/**
 * __useToggleFavoriteMutation__
 *
 * To run a mutation, you first call `useToggleFavoriteMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useToggleFavoriteMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [toggleFavoriteMutation, { data, loading, error }] = useToggleFavoriteMutation({
 *   variables: {
 *      coinId: // value for 'coinId'
 *   },
 * });
 */
export function useToggleFavoriteMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ToggleFavoriteMutation, ToggleFavoriteMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ToggleFavoriteMutation, ToggleFavoriteMutationVariables>(ToggleFavoriteDocument, options);
      }
export type ToggleFavoriteMutationHookResult = ReturnType<typeof useToggleFavoriteMutation>;
export type ToggleFavoriteMutationResult = ApolloReactCommon.MutationResult<ToggleFavoriteMutation>;
export type ToggleFavoriteMutationOptions = ApolloReactCommon.BaseMutationOptions<ToggleFavoriteMutation, ToggleFavoriteMutationVariables>;
export const ToggleNewsSourceDocument = gql`
    mutation ToggleNewsSource($id: ID!) {
  toggleNewsSource(id: $id) {
    id
    isActive
  }
}
    `;
export type ToggleNewsSourceMutationFn = ApolloReactCommon.MutationFunction<ToggleNewsSourceMutation, ToggleNewsSourceMutationVariables>;

/**
 * __useToggleNewsSourceMutation__
 *
 * To run a mutation, you first call `useToggleNewsSourceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useToggleNewsSourceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [toggleNewsSourceMutation, { data, loading, error }] = useToggleNewsSourceMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useToggleNewsSourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ToggleNewsSourceMutation, ToggleNewsSourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ToggleNewsSourceMutation, ToggleNewsSourceMutationVariables>(ToggleNewsSourceDocument, options);
      }
export type ToggleNewsSourceMutationHookResult = ReturnType<typeof useToggleNewsSourceMutation>;
export type ToggleNewsSourceMutationResult = ApolloReactCommon.MutationResult<ToggleNewsSourceMutation>;
export type ToggleNewsSourceMutationOptions = ApolloReactCommon.BaseMutationOptions<ToggleNewsSourceMutation, ToggleNewsSourceMutationVariables>;