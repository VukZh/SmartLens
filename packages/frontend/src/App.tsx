import './App.css'
import { TableCoins } from "./components/tableCoins.tsx";
import { useAuthStore } from "./store/authStore.ts";
import { AuthForm } from "./components/authForm.tsx";

function App() {

  const isAuthenticated = useAuthStore(state => state.isAuthenticated)

  return isAuthenticated ? <TableCoins/> : <AuthForm/>

}

export default App
