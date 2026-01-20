import './App.css'
import { Route , Routes, Router } from 'react-router-dom';
import HomePage from './Pages/HomePage/HomePage' 
import LoginPage from './Pages/LoginPage/Login' 
import ProductDetails from './Pages/ProductDetails/ProductDetails'
import TopHeader from './components/header/TopHeader/TopHeader'
import BtmHeader from './components/header/BtmHeader/BtmHeader'

function App() {
  return (
    <>
    <header>
      <TopHeader/>
      </header>
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />}/>  
        <Route path="/login" element={<LoginPage />} />
        <Route path="/product/:productId" element={<ProductDetails />} />
      </Routes>
      </Router>
    </>
  )
}

export default App
