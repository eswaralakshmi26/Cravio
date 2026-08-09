import React, { useState, useContext } from 'react'
import './Navbar.css'
import { StoreContext } from '../../context/StoreContext'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Navbar = ({ setShowLogin, showLogin }) => {

    const [menu, setMenu] = useState("home")
    const [menuOpen, setMenuOpen] = useState(false)

    const [searchOpen, setSearchOpen] = useState(false)
    const [searchText, setSearchText] = useState("")

    const {
        getTotalCartAmount,
        token,
        setToken,
        setCartItems
    } = useContext(StoreContext)

    const navigate = useNavigate()


    // =========================
    // LOGOUT
    // =========================

    const logout = () => {

        localStorage.removeItem("token")

        setToken("")

        setCartItems({})

        navigate("/")
    }


    // =========================
    // SEARCH
    // =========================

    const openSearch = () => {
        setSearchOpen(true)
    }


    const handleSearch = (e) => {

        if (e.key === "Enter") {

            e.preventDefault()

            const value = searchText.trim()

            if (value === "") {
                return
            }

            // Go to search page
            navigate(`/search?q=${encodeURIComponent(value)}`)

            // Close search box
            setSearchOpen(false)

        }
    }


    const closeSearch = () => {

        setSearchOpen(false)

        setSearchText("")
    }


    return (

        <div className={`navbar ${showLogin ? "navbar-login-open" : ""}`}>


            {/* =========================
                LEFT
            ========================= */}

            <div className="navbar-left">

                <img
                    src={assets.logo}
                    alt="Cravio Logo"
                    className="logo"
                />

                <img
                    src={assets.web_name}
                    alt="Cravio"
                    className="web-name"
                />

            </div>


            {/* =========================
                MENU
            ========================= */}

            <ul className={`navbar-menu ${menuOpen ? "show" : ""}`}>

                <li
                    onClick={() => {
                        setMenu("home")
                        setMenuOpen(false)
                    }}
                >

                    <Link
                        to="/"
                        className={menu === "home" ? "active" : ""}
                    >
                        Home
                    </Link>

                </li>


                <li
                    onClick={() => {
                        setMenu("menu")
                        setMenuOpen(false)
                    }}
                >

                    <a
                        href="/#explore-menu"
                        className={menu === "menu" ? "active" : ""}
                    >
                        Menu
                    </a>

                </li>


                <li
                    onClick={() => {
                        setMenu("mobile")
                        setMenuOpen(false)
                    }}
                >

                    <a
                        href="/#app-download"
                        className={menu === "mobile" ? "active" : ""}
                    >
                        Mobile App
                    </a>

                </li>


                <li
                    onClick={() => {
                        setMenu("contact")
                        setMenuOpen(false)
                    }}
                >

                    <a
                        href="/#footer"
                        className={menu === "contact" ? "active" : ""}
                    >
                        Contact
                    </a>

                </li>

            </ul>


            {/* =========================
                RIGHT
            ========================= */}

            <div className="navbar-right">


                {/* =========================
                    SEARCH
                ========================= */}

                <div className="navbar-search">

                    {!searchOpen ? (

                        <img
                            src={assets.search_icon}
                            alt="Search"
                            className="search-icon"
                            onClick={openSearch}
                        />

                    ) : (

                        <div className="search-box">

                            <img
                                src={assets.search_icon}
                                alt="Search"
                                className="search-icon"
                            />

                            <input
                                type="text"
                                placeholder="Search food..."
                                value={searchText}
                                onChange={(e) =>
                                    setSearchText(e.target.value)
                                }
                                onKeyDown={handleSearch}
                                autoFocus
                            />

                            <span
                                className="search-close"
                                onClick={closeSearch}
                            >
                                ×
                            </span>

                        </div>

                    )}

                </div>


                {/* =========================
                    CART
                ========================= */}

                <div className="navbar-search-icon">

                    <Link to="/cart">

                        <img
                            src={assets.basket_icon}
                            alt="Cart"
                        />

                        <div
                            className={
                                getTotalCartAmount() === 0
                                    ? ""
                                    : "dot"
                            }
                        />

                    </Link>

                </div>


                {/* =========================
                    PROFILE
                ========================= */}

                {!token ? (

                    <button
                        onClick={() => setShowLogin(true)}
                    >
                        Sign In
                    </button>

                ) : (

                    <div className="navbar-profile">

                        <img
                            src={assets.profile_icon}
                            alt="Profile"
                        />


                        <ul className="nav-profile-dropdown">

                            <li
                                onClick={() =>
                                    navigate("/myorders")
                                }
                            >

                                <img
                                    src={assets.bag_icon}
                                    alt="Orders"
                                />

                                <p>Orders</p>

                            </li>


                            <li onClick={logout}>

                                <img
                                    src={assets.logout_icon}
                                    alt="Logout"
                                />

                                <p>Logout</p>

                            </li>

                        </ul>

                    </div>

                )}

            </div>

        </div>
    )
}

export default Navbar