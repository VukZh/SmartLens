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
  id: Scalars['ID']['output'];
  image?: Maybe<Scalars['String']['output']>;
  latestMarketData?: Maybe<MarketData>;
  marketCapRank?: Maybe<Scalars['Float']['output']>;
  maxSupply?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  symbol: Scalars['String']['output'];
  totalSupply?: Maybe<Scalars['Float']['output']>;
}

export interface MarketData {
  buyVolume?: Maybe<Scalars['Float']['output']>;
  /** How many % currently in circulation */
  circulatingSupplyPercentage?: Maybe<Scalars['Float']['output']>;
  fdv?: Maybe<Scalars['Float']['output']>;
  high24h?: Maybe<Scalars['Float']['output']>;
  /** Volume to market cap ratio (Liquidity index) */
  liquidityIndex?: Maybe<Scalars['Float']['output']>;
  low24h?: Maybe<Scalars['Float']['output']>;
  marketCap?: Maybe<Scalars['Float']['output']>;
  marketCapRank?: Maybe<Scalars['Int']['output']>;
  openInterest?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
  priceChangePercentage1h?: Maybe<Scalars['Float']['output']>;
  priceChangePercentage7d?: Maybe<Scalars['Float']['output']>;
  priceChangePercentage24h?: Maybe<Scalars['Float']['output']>;
  sellVolume?: Maybe<Scalars['Float']['output']>;
  volume24h?: Maybe<Scalars['Float']['output']>;
}

export interface Mutation {
  login: AuthResponse;
  logout: Scalars['Boolean']['output'];
  refreshTokens: AuthResponse;
  register: AuthResponse;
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

export interface Query {
  askAI: Scalars['String']['output'];
  getCoins: Array<Coin>;
  me: UserType;
}


export interface QueryAskAiArgs {
  question: Scalars['String']['input'];
}

export interface UserType {
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
}

export interface AuthInput {
  email: string;
  password: string;
}

export type AskAiQueryVariables = Exact<{
  question: string;
}>;


export interface AskAiQuery { askAI: string }

export type GetCoinsQueryVariables = Exact<{ [key: string]: never; }>;


export interface GetCoinsQuery { getCoins: Array<{ id: string, name: string, symbol: string, image: string | null, latestMarketData: { price: number | null, priceChangePercentage24h: number | null, priceChangePercentage1h: number | null, priceChangePercentage7d: number | null, marketCap: number | null, volume24h: number | null, fdv: number | null, liquidityIndex: number | null, circulatingSupplyPercentage: number | null, marketCapRank: number | null, high24h: number | null, low24h: number | null } | null }> }

export type LoginMutationVariables = Exact<{
  input: AuthInput;
}>;


export interface LoginMutation { login: { accessToken: string, refreshToken: string, user: { id: string, email: string } } }

export type RefreshTokenMutationVariables = Exact<{
  refreshToken: string;
  userId: string;
}>;


export interface RefreshTokenMutation { refreshTokens: { accessToken: string, refreshToken: string, user: { id: string, email: string } } }

export type RegisterMutationVariables = Exact<{
  input: AuthInput;
}>;


export interface RegisterMutation { register: { accessToken: string, refreshToken: string, user: { id: string, email: string } } }


export const AskAiDocument = gql`
    query AskAI($question: String!) {
  askAI(question: $question)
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
export const GetCoinsDocument = gql`
    query GetCoins {
  getCoins {
    id
    name
    symbol
    image
    latestMarketData {
      price
      priceChangePercentage24h
      priceChangePercentage1h
      priceChangePercentage7d
      marketCap
      volume24h
      fdv
      liquidityIndex
      circulatingSupplyPercentage
      marketCapRank
      high24h
      low24h
    }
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