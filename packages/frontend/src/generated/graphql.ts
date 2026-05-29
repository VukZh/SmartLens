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
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type AuthInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type AuthResponse = {
  __typename?: 'AuthResponse';
  accessToken: Scalars['String']['output'];
  refreshToken: Scalars['String']['output'];
  user: UserType;
};

export type Coin = {
  __typename?: 'Coin';
  ath?: Maybe<Scalars['Float']['output']>;
  atl?: Maybe<Scalars['Float']['output']>;
  circulatingSupply?: Maybe<Scalars['Float']['output']>;
  id: Scalars['ID']['output'];
  image?: Maybe<Scalars['String']['output']>;
  latestMarketData?: Maybe<MarketData>;
  name: Scalars['String']['output'];
  symbol: Scalars['String']['output'];
  totalSupply?: Maybe<Scalars['Float']['output']>;
};

export type MarketData = {
  __typename?: 'MarketData';
  buyVolume?: Maybe<Scalars['Float']['output']>;
  high24h?: Maybe<Scalars['Float']['output']>;
  low24h?: Maybe<Scalars['Float']['output']>;
  marketCap?: Maybe<Scalars['Float']['output']>;
  marketCapRank?: Maybe<Scalars['Int']['output']>;
  openInterest?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
  priceChange24h?: Maybe<Scalars['Float']['output']>;
  priceChangePercentage24h?: Maybe<Scalars['Float']['output']>;
  sellVolume?: Maybe<Scalars['Float']['output']>;
  volume24h?: Maybe<Scalars['Float']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  login: AuthResponse;
  logout: Scalars['Boolean']['output'];
  refreshTokens: AuthResponse;
  register: AuthResponse;
};


export type MutationLoginArgs = {
  input: AuthInput;
};


export type MutationRefreshTokensArgs = {
  refreshToken: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};


export type MutationRegisterArgs = {
  input: AuthInput;
};

export type Query = {
  __typename?: 'Query';
  getCoins: Array<Coin>;
  me: UserType;
};

export type UserType = {
  __typename?: 'UserType';
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
};

export type GetCoinsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCoinsQuery = { getCoins: Array<{ id: string, name: string, symbol: string, image: string | null, latestMarketData: { price: number | null, priceChangePercentage24h: number | null } | null }> };

export type LoginMutationVariables = Exact<{
  email: string;
  password: string;
}>;


export type LoginMutation = { login: { accessToken: string, user: { id: string, email: string } } };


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
    mutation Login($email: String!, $password: String!) {
  login(input: {email: $email, password: $password}) {
    accessToken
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
 *      email: // value for 'email'
 *      password: // value for 'password'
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