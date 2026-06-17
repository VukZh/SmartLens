import './App.css'
import { TableCoins } from "./components/TableCoins.tsx";
import { useAuthStore } from "./store/authStore.ts";
import { AuthForm } from "./components/AuthForm.tsx";

function App() {

  const isAuthenticated = useAuthStore(state => state.isAuthenticated)

  return isAuthenticated ? <TableCoins/> : <AuthForm/>

}

export default App
