import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import AddRecipe from './components/AddRecipe'
import Details from './components/Details'
import Edit from './components/Edit'
import Register from './components/Register'
import Login from './components/Login'
import AddReview from './components/AddReview'
import Search from './components/Search'

function App() {
  const [isLogin, setIsLogin] = useState(false)

  function handleLogin(){
    let t = localStorage.getItem("Token")
    setIsLogin(t?true:false)
  }
  useEffect(()=>{
    handleLogin()
  },[])  

  return (
    <>
      <BrowserRouter>
        <Navbar fun={handleLogin} isLogin={isLogin} />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/add-review" element={<AddReview/>} />
          <Route path="/add-recipe" element={<AddRecipe/>} />
          <Route path="/details" element={<Details/>} />
          <Route path="/edit-recipe" element={<Edit/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login fun={handleLogin}/>} />
          <Route path="/search" element={<Search/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
