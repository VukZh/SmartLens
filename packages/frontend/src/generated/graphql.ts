/* eslint-disable */
// @ts-nocheck
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import type * as Types from './types';

import { gql } from '@apollo/client/core';
import type * as ApolloReactCommon from '@apollo/client/react';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type AlertCondition =
  | 'ABOVE'
  | 'BELOW';

export type AuthInput = {
  email: string;
  password: string;
};

export type CoinFilterInput = {
  maxChange1h?: number | null | undefined;
  maxChange7d?: number | null | undefined;
  maxChange24h?: number | null | undefined;
  maxLiquidity?: number | null | undefined;
  maxMarketCap?: number | null | undefined;
  maxMarketCapChange?: number | null | undefined;
  maxVolatility?: number | null | undefined;
  maxVolume24h?: number | null | undefined;
  minChange1h?: number | null | undefined;
  minChange7d?: number | null | undefined;
  minChange24h?: number | null | undefined;
  minLiquidity?: number | null | undefined;
  minMarketCap?: number | null | undefined;
  minMarketCapChange?: number | null | undefined;
  minVolatility?: number | null | undefined;
  minVolume24h?: number | null | undefined;
  onlyFavorites?: boolean | null | undefined;
};

export type CoinPaginationInput = {
  limit?: number;
  page?: number;
};

export type CoinSortInput = {
  field: string;
  order: SortOrder;
};

export type SortOrder =
  | 'ASC'
  | 'DESC';

export type AddNewsSourceMutationVariables = Exact<{
  name: string;
  url: string;
}>;


export type AddNewsSourceMutation = { addNewsSource: { id: string } };

export type AlertFiredSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type AlertFiredSubscription = { alertFired: { symbol: string, price: number, value: number, condition: string } };

export type AskAiQueryVariables = Exact<{
  question: string;
  coinId: string;
}>;


export type AskAiQuery = { askAI: string };

export type ChartableSymbolsQueryVariables = Exact<{
  symbols: Array<string> | string;
}>;


export type ChartableSymbolsQuery = { chartableSymbols: Array<string> };

export type CreateAlertMutationVariables = Exact<{
  coinId: string;
  condition: Types.AlertCondition;
  value: number;
}>;


export type CreateAlertMutation = { createAlert: { id: string } };

export type DeleteAlertMutationVariables = Exact<{
  id: string;
}>;


export type DeleteAlertMutation = { deleteAlert: boolean };

export type DeleteNewsSourceMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteNewsSourceMutation = { deleteNewsSource: boolean };

export type GetAlertsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAlertsQuery = { alerts: Array<{ id: string, symbol: string, condition: Types.AlertCondition, value: number, active: boolean, triggeredAt: unknown, createdAt: unknown }> };

export type GetCoinsQueryVariables = Exact<{
  pagination?: Types.CoinPaginationInput | null | undefined;
  filter?: Types.CoinFilterInput | null | undefined;
  sort?: Types.CoinSortInput | null | undefined;
}>;


export type GetCoinsQuery = { getCoins: { totalCount: number, items: Array<{ id: string, name: string, symbol: string, image: string | null, marketCapRank: number | null, currentPrice: number | null, priceChangePercentage1h: number | null, priceChangePercentage24h: number | null, priceChangePercentage7d: number | null, marketCap: number | null, volume24h: number | null, fdv: number | null, high24h: number | null, low24h: number | null, liquidityIndex: number | null, circulatingSupplyPercentage: number | null, marketCapChangePercentage24h: number | null, sparkline: Array<number> | null, isFavorite: boolean | null, volatility: number | null }> } };

export type CoinKlinesQueryVariables = Exact<{
  symbol: string;
  interval: string;
}>;


export type CoinKlinesQuery = { coinKlines: Array<{ time: number, open: number, high: number, low: number, close: number, volume: number }> };

export type GetNewsSourcesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetNewsSourcesQuery = { getNewsSources: Array<{ id: string, name: string, url: string, isActive: boolean }> };

export type LoginMutationVariables = Exact<{
  input: Types.AuthInput;
}>;


export type LoginMutation = { login: { accessToken: string, refreshToken: string, user: { id: string, email: string } } };

export type GetMacroQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMacroQuery = { getGlobalMacro: { dxy: number | null, gold: number | null, oil: number | null, sp500: number | null, russell: number | null, nasdaq: number | null, fearAndGreedIndex: number | null, updatedAt: unknown }, getEconomicCalendar: Array<{ id: string, title: string, country: string, date: unknown, impact: string, forecast: string | null, previous: string | null }> };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { me: { id: string, email: string, telegramChatId: string | null } };

export type RefreshTokenMutationVariables = Exact<{
  refreshToken: string;
  userId: string;
}>;


export type RefreshTokenMutation = { refreshTokens: { accessToken: string, refreshToken: string, user: { id: string, email: string } } };

export type RegisterMutationVariables = Exact<{
  input: Types.AuthInput;
}>;


export type RegisterMutation = { register: { accessToken: string, refreshToken: string, user: { id: string, email: string } } };

export type ToggleFavoriteMutationVariables = Exact<{
  coinId: string;
}>;


export type ToggleFavoriteMutation = { toggleFavorite: boolean };

export type SetTelegramChatIdMutationVariables = Exact<{
  chatId?: string | null | undefined;
}>;


export type SetTelegramChatIdMutation = { setTelegramChatId: boolean };

export type ToggleNewsSourceMutationVariables = Exact<{
  id: string | number;
}>;


export type ToggleNewsSourceMutation = { toggleNewsSource: { id: string, isActive: boolean } };


export const AddNewsSourceDocument = gql`
    mutation AddNewsSource($name: String!, $url: String!) {
  addNewsSource(name: $name, url: $url) {
    id
  }
}
    `;
export type AddNewsSourceMutationFn = ApolloReactCommon.MutationFunction<Types.AddNewsSourceMutation, Types.AddNewsSourceMutationVariables>;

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
export function useAddNewsSourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.AddNewsSourceMutation, Types.AddNewsSourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.AddNewsSourceMutation, Types.AddNewsSourceMutationVariables>(AddNewsSourceDocument, options);
      }
export type AddNewsSourceMutationHookResult = ReturnType<typeof useAddNewsSourceMutation>;
export type AddNewsSourceMutationResult = ApolloReactCommon.MutationResult<Types.AddNewsSourceMutation>;
export type AddNewsSourceMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.AddNewsSourceMutation, Types.AddNewsSourceMutationVariables>;
export const AlertFiredDocument = gql`
    subscription AlertFired {
  alertFired {
    symbol
    price
    value
    condition
  }
}
    `;

/**
 * __useAlertFiredSubscription__
 *
 * To run a query within a React component, call `useAlertFiredSubscription` and pass it any options that fit your needs.
 * When your component renders, `useAlertFiredSubscription` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the subscription, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAlertFiredSubscription({
 *   variables: {
 *   },
 * });
 */
export function useAlertFiredSubscription(baseOptions?: ApolloReactHooks.SubscriptionHookOptions<Types.AlertFiredSubscription, Types.AlertFiredSubscriptionVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useSubscription<Types.AlertFiredSubscription, Types.AlertFiredSubscriptionVariables>(AlertFiredDocument, options);
      }
export type AlertFiredSubscriptionHookResult = ReturnType<typeof useAlertFiredSubscription>;
export type AlertFiredSubscriptionResult = ApolloReactCommon.SubscriptionResult<Types.AlertFiredSubscription>;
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
export function useAskAiQuery(baseOptions: ApolloReactHooks.QueryHookOptions<Types.AskAiQuery, Types.AskAiQueryVariables> & ({ variables: Types.AskAiQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<Types.AskAiQuery, Types.AskAiQueryVariables>(AskAiDocument, options);
      }
export function useAskAiLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<Types.AskAiQuery, Types.AskAiQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<Types.AskAiQuery, Types.AskAiQueryVariables>(AskAiDocument, options);
        }
// @ts-ignore
export function useAskAiSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<Types.AskAiQuery, Types.AskAiQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.AskAiQuery, Types.AskAiQueryVariables>;
export function useAskAiSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.AskAiQuery, Types.AskAiQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.AskAiQuery | undefined, Types.AskAiQueryVariables>;
export function useAskAiSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.AskAiQuery, Types.AskAiQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<Types.AskAiQuery, Types.AskAiQueryVariables>(AskAiDocument, options);
        }
export type AskAiQueryHookResult = ReturnType<typeof useAskAiQuery>;
export type AskAiLazyQueryHookResult = ReturnType<typeof useAskAiLazyQuery>;
export type AskAiSuspenseQueryHookResult = ReturnType<typeof useAskAiSuspenseQuery>;
export type AskAiQueryResult = ApolloReactCommon.QueryResult<Types.AskAiQuery, Types.AskAiQueryVariables>;
export const ChartableSymbolsDocument = gql`
    query ChartableSymbols($symbols: [String!]!) {
  chartableSymbols(symbols: $symbols)
}
    `;

/**
 * __useChartableSymbolsQuery__
 *
 * To run a query within a React component, call `useChartableSymbolsQuery` and pass it any options that fit your needs.
 * When your component renders, `useChartableSymbolsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useChartableSymbolsQuery({
 *   variables: {
 *      symbols: // value for 'symbols'
 *   },
 * });
 */
export function useChartableSymbolsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables> & ({ variables: Types.ChartableSymbolsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>(ChartableSymbolsDocument, options);
      }
export function useChartableSymbolsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>(ChartableSymbolsDocument, options);
        }
// @ts-ignore
export function useChartableSymbolsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>;
export function useChartableSymbolsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.ChartableSymbolsQuery | undefined, Types.ChartableSymbolsQueryVariables>;
export function useChartableSymbolsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>(ChartableSymbolsDocument, options);
        }
export type ChartableSymbolsQueryHookResult = ReturnType<typeof useChartableSymbolsQuery>;
export type ChartableSymbolsLazyQueryHookResult = ReturnType<typeof useChartableSymbolsLazyQuery>;
export type ChartableSymbolsSuspenseQueryHookResult = ReturnType<typeof useChartableSymbolsSuspenseQuery>;
export type ChartableSymbolsQueryResult = ApolloReactCommon.QueryResult<Types.ChartableSymbolsQuery, Types.ChartableSymbolsQueryVariables>;
export const CreateAlertDocument = gql`
    mutation CreateAlert($coinId: String!, $condition: AlertCondition!, $value: Float!) {
  createAlert(coinId: $coinId, condition: $condition, value: $value) {
    id
  }
}
    `;
export type CreateAlertMutationFn = ApolloReactCommon.MutationFunction<Types.CreateAlertMutation, Types.CreateAlertMutationVariables>;

/**
 * __useCreateAlertMutation__
 *
 * To run a mutation, you first call `useCreateAlertMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAlertMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAlertMutation, { data, loading, error }] = useCreateAlertMutation({
 *   variables: {
 *      coinId: // value for 'coinId'
 *      condition: // value for 'condition'
 *      value: // value for 'value'
 *   },
 * });
 */
export function useCreateAlertMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.CreateAlertMutation, Types.CreateAlertMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.CreateAlertMutation, Types.CreateAlertMutationVariables>(CreateAlertDocument, options);
      }
export type CreateAlertMutationHookResult = ReturnType<typeof useCreateAlertMutation>;
export type CreateAlertMutationResult = ApolloReactCommon.MutationResult<Types.CreateAlertMutation>;
export type CreateAlertMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.CreateAlertMutation, Types.CreateAlertMutationVariables>;
export const DeleteAlertDocument = gql`
    mutation DeleteAlert($id: String!) {
  deleteAlert(id: $id)
}
    `;
export type DeleteAlertMutationFn = ApolloReactCommon.MutationFunction<Types.DeleteAlertMutation, Types.DeleteAlertMutationVariables>;

/**
 * __useDeleteAlertMutation__
 *
 * To run a mutation, you first call `useDeleteAlertMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAlertMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAlertMutation, { data, loading, error }] = useDeleteAlertMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteAlertMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.DeleteAlertMutation, Types.DeleteAlertMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.DeleteAlertMutation, Types.DeleteAlertMutationVariables>(DeleteAlertDocument, options);
      }
export type DeleteAlertMutationHookResult = ReturnType<typeof useDeleteAlertMutation>;
export type DeleteAlertMutationResult = ApolloReactCommon.MutationResult<Types.DeleteAlertMutation>;
export type DeleteAlertMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.DeleteAlertMutation, Types.DeleteAlertMutationVariables>;
export const DeleteNewsSourceDocument = gql`
    mutation DeleteNewsSource($id: ID!) {
  deleteNewsSource(id: $id)
}
    `;
export type DeleteNewsSourceMutationFn = ApolloReactCommon.MutationFunction<Types.DeleteNewsSourceMutation, Types.DeleteNewsSourceMutationVariables>;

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
export function useDeleteNewsSourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.DeleteNewsSourceMutation, Types.DeleteNewsSourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.DeleteNewsSourceMutation, Types.DeleteNewsSourceMutationVariables>(DeleteNewsSourceDocument, options);
      }
export type DeleteNewsSourceMutationHookResult = ReturnType<typeof useDeleteNewsSourceMutation>;
export type DeleteNewsSourceMutationResult = ApolloReactCommon.MutationResult<Types.DeleteNewsSourceMutation>;
export type DeleteNewsSourceMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.DeleteNewsSourceMutation, Types.DeleteNewsSourceMutationVariables>;
export const GetAlertsDocument = gql`
    query GetAlerts {
  alerts {
    id
    symbol
    condition
    value
    active
    triggeredAt
    createdAt
  }
}
    `;

/**
 * __useGetAlertsQuery__
 *
 * To run a query within a React component, call `useGetAlertsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAlertsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAlertsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetAlertsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>(GetAlertsDocument, options);
      }
export function useGetAlertsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>(GetAlertsDocument, options);
        }
// @ts-ignore
export function useGetAlertsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>;
export function useGetAlertsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.GetAlertsQuery | undefined, Types.GetAlertsQueryVariables>;
export function useGetAlertsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>(GetAlertsDocument, options);
        }
export type GetAlertsQueryHookResult = ReturnType<typeof useGetAlertsQuery>;
export type GetAlertsLazyQueryHookResult = ReturnType<typeof useGetAlertsLazyQuery>;
export type GetAlertsSuspenseQueryHookResult = ReturnType<typeof useGetAlertsSuspenseQuery>;
export type GetAlertsQueryResult = ApolloReactCommon.QueryResult<Types.GetAlertsQuery, Types.GetAlertsQueryVariables>;
export const GetCoinsDocument = gql`
    query GetCoins($pagination: CoinPaginationInput, $filter: CoinFilterInput, $sort: CoinSortInput) {
  getCoins(pagination: $pagination, filter: $filter, sort: $sort) {
    items {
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
    totalCount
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
export function useGetCoinsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>(GetCoinsDocument, options);
      }
export function useGetCoinsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>(GetCoinsDocument, options);
        }
// @ts-ignore
export function useGetCoinsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>;
export function useGetCoinsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.GetCoinsQuery | undefined, Types.GetCoinsQueryVariables>;
export function useGetCoinsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>(GetCoinsDocument, options);
        }
export type GetCoinsQueryHookResult = ReturnType<typeof useGetCoinsQuery>;
export type GetCoinsLazyQueryHookResult = ReturnType<typeof useGetCoinsLazyQuery>;
export type GetCoinsSuspenseQueryHookResult = ReturnType<typeof useGetCoinsSuspenseQuery>;
export type GetCoinsQueryResult = ApolloReactCommon.QueryResult<Types.GetCoinsQuery, Types.GetCoinsQueryVariables>;
export const CoinKlinesDocument = gql`
    query CoinKlines($symbol: String!, $interval: String!) {
  coinKlines(symbol: $symbol, interval: $interval) {
    time
    open
    high
    low
    close
    volume
  }
}
    `;

/**
 * __useCoinKlinesQuery__
 *
 * To run a query within a React component, call `useCoinKlinesQuery` and pass it any options that fit your needs.
 * When your component renders, `useCoinKlinesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCoinKlinesQuery({
 *   variables: {
 *      symbol: // value for 'symbol'
 *      interval: // value for 'interval'
 *   },
 * });
 */
export function useCoinKlinesQuery(baseOptions: ApolloReactHooks.QueryHookOptions<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables> & ({ variables: Types.CoinKlinesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>(CoinKlinesDocument, options);
      }
export function useCoinKlinesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>(CoinKlinesDocument, options);
        }
// @ts-ignore
export function useCoinKlinesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>;
export function useCoinKlinesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.CoinKlinesQuery | undefined, Types.CoinKlinesQueryVariables>;
export function useCoinKlinesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>(CoinKlinesDocument, options);
        }
export type CoinKlinesQueryHookResult = ReturnType<typeof useCoinKlinesQuery>;
export type CoinKlinesLazyQueryHookResult = ReturnType<typeof useCoinKlinesLazyQuery>;
export type CoinKlinesSuspenseQueryHookResult = ReturnType<typeof useCoinKlinesSuspenseQuery>;
export type CoinKlinesQueryResult = ApolloReactCommon.QueryResult<Types.CoinKlinesQuery, Types.CoinKlinesQueryVariables>;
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
export function useGetNewsSourcesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>(GetNewsSourcesDocument, options);
      }
export function useGetNewsSourcesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>(GetNewsSourcesDocument, options);
        }
// @ts-ignore
export function useGetNewsSourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>;
export function useGetNewsSourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.GetNewsSourcesQuery | undefined, Types.GetNewsSourcesQueryVariables>;
export function useGetNewsSourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>(GetNewsSourcesDocument, options);
        }
export type GetNewsSourcesQueryHookResult = ReturnType<typeof useGetNewsSourcesQuery>;
export type GetNewsSourcesLazyQueryHookResult = ReturnType<typeof useGetNewsSourcesLazyQuery>;
export type GetNewsSourcesSuspenseQueryHookResult = ReturnType<typeof useGetNewsSourcesSuspenseQuery>;
export type GetNewsSourcesQueryResult = ApolloReactCommon.QueryResult<Types.GetNewsSourcesQuery, Types.GetNewsSourcesQueryVariables>;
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
export type LoginMutationFn = ApolloReactCommon.MutationFunction<Types.LoginMutation, Types.LoginMutationVariables>;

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
export function useLoginMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.LoginMutation, Types.LoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.LoginMutation, Types.LoginMutationVariables>(LoginDocument, options);
      }
export type LoginMutationHookResult = ReturnType<typeof useLoginMutation>;
export type LoginMutationResult = ApolloReactCommon.MutationResult<Types.LoginMutation>;
export type LoginMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.LoginMutation, Types.LoginMutationVariables>;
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
export function useGetMacroQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<Types.GetMacroQuery, Types.GetMacroQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<Types.GetMacroQuery, Types.GetMacroQueryVariables>(GetMacroDocument, options);
      }
export function useGetMacroLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<Types.GetMacroQuery, Types.GetMacroQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<Types.GetMacroQuery, Types.GetMacroQueryVariables>(GetMacroDocument, options);
        }
// @ts-ignore
export function useGetMacroSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<Types.GetMacroQuery, Types.GetMacroQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.GetMacroQuery, Types.GetMacroQueryVariables>;
export function useGetMacroSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.GetMacroQuery, Types.GetMacroQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.GetMacroQuery | undefined, Types.GetMacroQueryVariables>;
export function useGetMacroSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.GetMacroQuery, Types.GetMacroQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<Types.GetMacroQuery, Types.GetMacroQueryVariables>(GetMacroDocument, options);
        }
export type GetMacroQueryHookResult = ReturnType<typeof useGetMacroQuery>;
export type GetMacroLazyQueryHookResult = ReturnType<typeof useGetMacroLazyQuery>;
export type GetMacroSuspenseQueryHookResult = ReturnType<typeof useGetMacroSuspenseQuery>;
export type GetMacroQueryResult = ApolloReactCommon.QueryResult<Types.GetMacroQuery, Types.GetMacroQueryVariables>;
export const MeDocument = gql`
    query Me {
  me {
    id
    email
    telegramChatId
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
export function useMeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<Types.MeQuery, Types.MeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<Types.MeQuery, Types.MeQueryVariables>(MeDocument, options);
      }
export function useMeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<Types.MeQuery, Types.MeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<Types.MeQuery, Types.MeQueryVariables>(MeDocument, options);
        }
// @ts-ignore
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<Types.MeQuery, Types.MeQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.MeQuery, Types.MeQueryVariables>;
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.MeQuery, Types.MeQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<Types.MeQuery | undefined, Types.MeQueryVariables>;
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<Types.MeQuery, Types.MeQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<Types.MeQuery, Types.MeQueryVariables>(MeDocument, options);
        }
export type MeQueryHookResult = ReturnType<typeof useMeQuery>;
export type MeLazyQueryHookResult = ReturnType<typeof useMeLazyQuery>;
export type MeSuspenseQueryHookResult = ReturnType<typeof useMeSuspenseQuery>;
export type MeQueryResult = ApolloReactCommon.QueryResult<Types.MeQuery, Types.MeQueryVariables>;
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
export type RefreshTokenMutationFn = ApolloReactCommon.MutationFunction<Types.RefreshTokenMutation, Types.RefreshTokenMutationVariables>;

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
export function useRefreshTokenMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.RefreshTokenMutation, Types.RefreshTokenMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.RefreshTokenMutation, Types.RefreshTokenMutationVariables>(RefreshTokenDocument, options);
      }
export type RefreshTokenMutationHookResult = ReturnType<typeof useRefreshTokenMutation>;
export type RefreshTokenMutationResult = ApolloReactCommon.MutationResult<Types.RefreshTokenMutation>;
export type RefreshTokenMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.RefreshTokenMutation, Types.RefreshTokenMutationVariables>;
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
export type RegisterMutationFn = ApolloReactCommon.MutationFunction<Types.RegisterMutation, Types.RegisterMutationVariables>;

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
export function useRegisterMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.RegisterMutation, Types.RegisterMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.RegisterMutation, Types.RegisterMutationVariables>(RegisterDocument, options);
      }
export type RegisterMutationHookResult = ReturnType<typeof useRegisterMutation>;
export type RegisterMutationResult = ApolloReactCommon.MutationResult<Types.RegisterMutation>;
export type RegisterMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.RegisterMutation, Types.RegisterMutationVariables>;
export const ToggleFavoriteDocument = gql`
    mutation ToggleFavorite($coinId: String!) {
  toggleFavorite(coinId: $coinId)
}
    `;
export type ToggleFavoriteMutationFn = ApolloReactCommon.MutationFunction<Types.ToggleFavoriteMutation, Types.ToggleFavoriteMutationVariables>;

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
export function useToggleFavoriteMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.ToggleFavoriteMutation, Types.ToggleFavoriteMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.ToggleFavoriteMutation, Types.ToggleFavoriteMutationVariables>(ToggleFavoriteDocument, options);
      }
export type ToggleFavoriteMutationHookResult = ReturnType<typeof useToggleFavoriteMutation>;
export type ToggleFavoriteMutationResult = ApolloReactCommon.MutationResult<Types.ToggleFavoriteMutation>;
export type ToggleFavoriteMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.ToggleFavoriteMutation, Types.ToggleFavoriteMutationVariables>;
export const SetTelegramChatIdDocument = gql`
    mutation SetTelegramChatId($chatId: String) {
  setTelegramChatId(chatId: $chatId)
}
    `;
export type SetTelegramChatIdMutationFn = ApolloReactCommon.MutationFunction<Types.SetTelegramChatIdMutation, Types.SetTelegramChatIdMutationVariables>;

/**
 * __useSetTelegramChatIdMutation__
 *
 * To run a mutation, you first call `useSetTelegramChatIdMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSetTelegramChatIdMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [setTelegramChatIdMutation, { data, loading, error }] = useSetTelegramChatIdMutation({
 *   variables: {
 *      chatId: // value for 'chatId'
 *   },
 * });
 */
export function useSetTelegramChatIdMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.SetTelegramChatIdMutation, Types.SetTelegramChatIdMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.SetTelegramChatIdMutation, Types.SetTelegramChatIdMutationVariables>(SetTelegramChatIdDocument, options);
      }
export type SetTelegramChatIdMutationHookResult = ReturnType<typeof useSetTelegramChatIdMutation>;
export type SetTelegramChatIdMutationResult = ApolloReactCommon.MutationResult<Types.SetTelegramChatIdMutation>;
export type SetTelegramChatIdMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.SetTelegramChatIdMutation, Types.SetTelegramChatIdMutationVariables>;
export const ToggleNewsSourceDocument = gql`
    mutation ToggleNewsSource($id: ID!) {
  toggleNewsSource(id: $id) {
    id
    isActive
  }
}
    `;
export type ToggleNewsSourceMutationFn = ApolloReactCommon.MutationFunction<Types.ToggleNewsSourceMutation, Types.ToggleNewsSourceMutationVariables>;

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
export function useToggleNewsSourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<Types.ToggleNewsSourceMutation, Types.ToggleNewsSourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<Types.ToggleNewsSourceMutation, Types.ToggleNewsSourceMutationVariables>(ToggleNewsSourceDocument, options);
      }
export type ToggleNewsSourceMutationHookResult = ReturnType<typeof useToggleNewsSourceMutation>;
export type ToggleNewsSourceMutationResult = ApolloReactCommon.MutationResult<Types.ToggleNewsSourceMutation>;
export type ToggleNewsSourceMutationOptions = ApolloReactCommon.BaseMutationOptions<Types.ToggleNewsSourceMutation, Types.ToggleNewsSourceMutationVariables>;