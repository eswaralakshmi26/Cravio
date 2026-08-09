import React, { useContext, useState } from "react";
import "./Payment.css";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import { toast } from "react-toastify";

const Payment = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const {
        url,
        token,
        setCartItems,
        fetchUserOrders
    } = useContext(StoreContext);

    const [loading, setLoading] = useState(false);

    const orderData = location.state;

    if (!orderData) {
        navigate("/");
        return null;
    }

    const payNow = async () => {

        if (!token) {
            toast.error("Please login first.");
            return;
        }

        setLoading(true);

        try {

            // Mock payment delay
            await new Promise((resolve) => setTimeout(resolve, 2500));

            const response = await axios.post(
                url + "/api/order/place",
                orderData,
                {
                    headers: {
                        token,
                    },
                }
            );

            if (response.data.success) {

                // Clear frontend cart
                setCartItems({});

                // Reload latest orders
                await fetchUserOrders();
                toast.success("Order placed successfully!");

                // Navigate
                navigate("/success");

            } else {

                toast.error(response.data.message);

            }

        } catch (error) {

            console.log(error);
            toast.error("Payment Failed");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="payment">

            <div className="payment-card">

                <h1>Mock Payment</h1>

                <p>Total Amount</p>

                <h2>₹ {orderData.amount}</h2>

                <button
                    disabled={loading}
                    onClick={payNow}
                >
                    {loading ? "Processing..." : "Pay Now"}
                </button>

            </div>

        </div>

    );

};

export default Payment;