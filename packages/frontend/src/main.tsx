import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { apolloClient } from "./lib/apollo";
import { ApolloProvider } from '@apollo/client/react';
import { MantineProvider } from '@mantine/core';
import { BrowserRouter } from 'react-router-dom';

import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { Notifications } from "@mantine/notifications";


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <MantineProvider defaultColorScheme="dark">
        <Notifications position='top-right'/>
        <BrowserRouter>
          <App/>
        </BrowserRouter>
      </MantineProvider>
    </ApolloProvider>
  </StrictMode>,
)
