import React from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {

    const navigate = useNavigate();

    return (
        <div className="order-success">

            <div className="success-box">

                <h1>🎉 Order Placed Successfully!</h1>

                <p>
                    Thank you for ordering with <b>Cravio</b>.
                </p>

                <p>
                    Your mock payment was successful and your order has been placed.
                </p>

                <button onClick={() => navigate("/")}>
                    Continue Shopping
                </button>

            </div>

        </div>
    );
};

export default OrderSuccess;