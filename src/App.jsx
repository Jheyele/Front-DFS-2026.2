import { useState } from 'react'
import { UserList } from './components/UserList'
import { UserForm } from './components/UserForm'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { Home } from './pages/Home'
import { LoginPage } from './pages/LoginPage'
import { useAuth } from './context/AuthContext'
import { isTokenValid, isTokenValidAndIsAdmin } from './services/ApiService'

const AuthRoute = ({children}) => {
  const { data } = useAuth();

  if(!isTokenValid(data.token)){
      return <Navigate to={"/login"} />
  }

  return children;
}

const AuthRouteAdmin = ({children}) => {
  const { data } = useAuth();

  if(!isTokenValidAndIsAdmin(data.token)){
      return <Navigate to={"/login"} />
  }

  return children;
}


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<LoginPage />}/>
        <Route path='/' element={<AuthRoute><LandingPage /></AuthRoute>}/>
        <Route path='/users' element={<AuthRoute><UserList /></AuthRoute>}/>
        <Route path='/save-user' element={<AuthRoute><Home><UserForm/></Home></AuthRoute>}/>
        <Route path='/edit-user/:id' element={<AuthRouteAdmin><Home><UserForm/></Home></AuthRouteAdmin>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
