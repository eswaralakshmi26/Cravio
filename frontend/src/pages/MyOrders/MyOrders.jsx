import React, { useContext, useEffect } from "react";
import "./MyOrders.css";
import { StoreContext } from "../../context/StoreContext";

const MyOrders = () => {

  const {
    orders,
    fetchUserOrders,
    token,
    url,
    cancelOrder
  } = useContext(StoreContext);

  useEffect(() => {
    if (token) {
      fetchUserOrders();
    }
  }, [token]);

  return (

    <div className="my-orders">

      <h2>My Orders</h2>

      {
        orders.length === 0 ? (

          <div className="empty-orders">
            <h3>No Orders Found</h3>
            <p>You haven't placed any orders yet.</p>
          </div>

        ) : (

          <div className="orders-container">

            {
              orders.map((order, index) => (

                <div className="order-card" key={order._id}>
                  <div className="order-header">
                    <div>

                      <h3>Order {index + 1}</h3>

                      {
                        order.date && (
                          <small className="order-date">
                            {new Date(order.date).toLocaleString("en-IN")}
                          </small>
                        )
                      }

                    </div>

                    <div className="order-actions">
                      <p
  className={
    order.status === "Food Processing"
      ? "status processing"
      : order.status === "Out for Delivery"
      ? "status delivery"
      : "status delivered"
  }
>
  {order.status}
</p>
                      

              <button
    className="cancel-btn"
    onClick={() => cancelOrder(order._id)}
>
    Cancel Order
</button>

                    </div>

                  </div>

                  <hr />

                  <div className="order-items">

                    {
                      order.items.map((item) => (

                        <div
                          className="order-item"
                          key={item._id}
                        >

                          <img
                            src={url + "/images/" + item.image}
                            alt={item.name}
                          />

                          <div>

                            <h4>{item.name}</h4>

                            <p>
                              Quantity : {item.quantity}
                            </p>

                          </div>

                          <h4>
                            $ {item.price}
                          </h4>

                        </div>

                      ))
                    }

                  </div>

                  <hr />

                  <div className="order-footer">

                    <p>
                      <strong>Total :</strong> $ {order.amount}
                    </p>

                    <p>
                      <strong>Payment :</strong> {order.paymentMethod}
                    </p>


                  </div>

                </div>

              ))
            }

          </div>

        )
      }

    </div>

  );

};

export default MyOrders;