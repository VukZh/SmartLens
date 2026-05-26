import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { apolloClient } from "./lib/apollo";
import { ApolloProvider } from '@apollo/client/react';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <MantineProvider defaultColorScheme="dark">
        <App/>
      </MantineProvider>
    </ApolloProvider>
  </StrictMode>,
)
