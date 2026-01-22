
import { Routes, Route, BrowserRouter } from 'react-router-dom';

import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails';
import { useState } from 'react';
import Cart from './pages/cart';


function App() {
const[cardItems,setCardItems]=useState([])
  return (
    

    <div className='App'>
      <BrowserRouter>
        
          <Navbar cardItems={cardItems} />
        <Routes>
      <Route path="/" element={<Home cardItems={cardItems} setCardItems={setCardItems} />} />
      <Route path="/search" element={<Home />} />
       <Route path="/product/:id" element={<ProductDetails cardItems={cardItems} setCardItems={setCardItems}/>} />
        <Route path="/cart" element={<Cart cardItems={cardItems} setCardItems={setCardItems}/>} />
    </Routes>

      <Footer />
      </BrowserRouter>

    </div>

  )
}

export default App
