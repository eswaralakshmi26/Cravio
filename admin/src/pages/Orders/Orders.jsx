import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Orders.css";
import { assets } from "../../assets/assets";

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${url}/api/order/list`);

      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Update order status
  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(`${url}/api/order/status`, {
        orderId,
        status: event.target.value,
      });

      if (response.data.success) {
        event.target.blur();
        fetchOrders();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders">
      <h2>All Orders</h2>

      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          {/* Header */}
          <div className="order-header">
            {/* Parcel Icon */}
            <div className="order-icon">
              <img src={assets.parcel_icon} alt="Parcel" />
            </div>

            {/* Customer Details */}
            <div className="customer-details">
              <h3>
                {order.address.firstName} {order.address.lastName}
              </h3>

              <p>📞 {order.address.phone}</p>

              <p>
                📍 {order.address.street}, {order.address.city},{" "}
                {order.address.state} - {order.address.zipcode}
              </p>
            </div>

            {/* Amount & Status */}
            <div className="order-summary">
              <div className="summary-item">
                <span className="summary-title">Amount</span>
                <h2>${order.amount}</h2>
              </div>

              <select
                className={
                  order.status === "Food Processing"
                    ? "processing-select"
                    : order.status === "Out for Delivery"
                      ? "delivery-select"
                      : "delivered-select"
                }
                value={order.status}
                onChange={(event) => statusHandler(event, order._id)}
              >
                <option value="Food Processing">Food Processing</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>

          {/* Ordered Items */}
          <div className="food-items">
            <h4>🍽️ Ordered Items</h4>

            {order.items.map((item, index) => (
              <div className="food-item" key={index}>
                <span>{item.name}</span>
                <span className="qty">× {item.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;