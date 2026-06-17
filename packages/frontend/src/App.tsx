import './App.css'
import { TableCoins } from "./components/TableCoins.tsx";
import { useAuthStore } from "./store/authStore.ts";
import { AuthForm } from "./components/AuthForm.tsx";
import { useMeQuery } from "./generated/graphql.ts";
import { Center, Loader } from "@mantine/core";
import { useEffect } from "react";

function App() {

  const {isAuthenticated, logout} = useAuthStore();

  const {data, error, loading} = useMeQuery({
    skip: !isAuthenticated,
    fetchPolicy: 'network-only',
    errorPolicy: 'all'
  })

  useEffect(() => {
    if (error) {
      const msg = error.message.toLowerCase()
      if (msg.includes('unauthorized') || msg.includes('not authenticated') || msg.includes('access denied') || msg.includes('not found')) {
        logout()
      }
    }
    if (!loading && isAuthenticated && data && !data.me) {
      logout()
    }
  }, [error, data, loading, isAuthenticated, logout]);

  if (isAuthenticated && loading) {
    return <Center h="100vh"><Loader size="xl"/></Center>;
  }

  const showTable = isAuthenticated && !!data?.me && !error;


  return showTable ? <TableCoins/> : <AuthForm/>

}

export default App
