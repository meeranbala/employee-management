import { useState } from 'react'
import './App.css'
import MainPage from './Components/MainPage'
import LoginPage from './Pages/LoginPage'
import { BrowserRouter } from 'react-router-dom'

function App() {
  const [loggedIn, setLoggedIn] = useState<boolean>(false);

  return (
    <>
    <div>
        <BrowserRouter>
        {loggedIn ? <MainPage onLogout={()=> setLoggedIn(false)}/> : <LoginPage onLogin={() => setLoggedIn(true)}/>}
        {/* <MainPage/> */}
        </BrowserRouter>
    </div>
    </>
  )
}

export default App
