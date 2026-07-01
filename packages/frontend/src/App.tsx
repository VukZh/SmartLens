import './App.css'
import { TableCoins } from "./pages/TableCoins.tsx";
import { useAuthStore } from "./store/authStore.ts";
import { AuthForm } from "./pages/AuthForm.tsx";
import { useMeQuery } from "./generated/graphql.ts";
import { Center, Loader } from "@mantine/core";
import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { Charts } from "./pages/Charts.tsx";
import { AlertListener } from "./components/AlertListener.tsx";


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

  if (!showTable) return <AuthForm/>


  return (
    <>
      <AlertListener />
      <Routes>
      <Route path="/" element={<TableCoins/>}/>
      <Route path="/charts" element={<Charts/>}/>
    </Routes>
    </>

  )

}

export default App
