import React, { useState } from 'react'

import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

import Navbar from './components/Navbar/Navbar'

import { Route, Routes } from 'react-router-dom'

import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import OrderSuccess from "./pages/OrderSuccess/OrderSuccess"
import Payment from "./pages/Payment/Payment"
import MyOrders from "./pages/MyOrders/MyOrders"
import SearchResults from "./pages/SearchResults/SearchResults"

import LoginPopup from './components/LoginPopup/LoginPopup'
import Footer from './components/Footer/Footer'


const App = () => {

    const [showLogin, setShowLogin] = useState(false)


    return (

        <>

            {/* LOGIN POPUP */}

            {showLogin && (

                <LoginPopup
                    setShowLogin={setShowLogin}
                />

            )}


            <div className="app">

                {/* NAVBAR */}

                <Navbar
                    setShowLogin={setShowLogin}
                    showLogin={showLogin}
                />


                {/* ROUTES */}

                <Routes>

                    <Route
                        path="/"
                        element={<Home />}
                    />


                    <Route
                        path="/search"
                        element={<SearchResults />}
                    />


                    <Route
                        path="/cart"
                        element={<Cart />}
                    />


                    <Route
                        path="/order"
                        element={<PlaceOrder />}
                    />


                    <Route
                        path="/payment"
                        element={<Payment />}
                    />


                    <Route
                        path="/success"
                        element={<OrderSuccess />}
                    />


                    <Route
                        path="/myorders"
                        element={<MyOrders />}
                    />

                </Routes>

            </div>


            <Footer />


            

            <ToastContainer
                position="top-right"
                autoClose={3000}
                newestOnTop
                closeOnClick
                pauseOnHover
            />

        </>
    )
}


export default App