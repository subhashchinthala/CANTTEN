import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../App";
import { useParams } from "react-router-dom";
import "./Order.css";

const CountdownTimer = ({ expiresAt, onExpire }) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const expiryTime = new Date(expiresAt).getTime();
      return Math.max(0, Math.floor((expiryTime - now) / 1000));
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);
      if (remaining === 0) {
        onExpire();
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [expiresAt, onExpire]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className={`countdown ${timeLeft < 60 ? 'countdown-warning' : ''}`}>
      Time remaining: {minutes}:{seconds.toString().padStart(2, '0')}
    </div>
  );
};

export default function Order() {
  const API_URL = 'https://merncafebackend-2.onrender.com';
  const { user } = useContext(AppContext);
  const [error, setError] = useState();
  const [orders, setOrders] = useState([]);
  const { orderId } = useParams();
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const fetchOrders = async () => {
    try {
      const url = `${API_URL}/api/orders/${user.email}`;
      const result = await axios.get(url);
      setOrders(result.data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }
  };

  const handlePayment = async (orderId) => {
    try {
      setPaymentProcessing(true);
      await axios.patch(`${API_URL}/api/orders/${orderId}`, {
        status: 'preparing',
        paymentStatus: 'completed'
      });
      await fetchOrders();
    } catch (err) {
      setError("Payment failed. Please try again.");
    } finally {
      setPaymentProcessing(false);
    }
  };

  const handleOrderExpiry = async (orderId) => {
    try {
      const order = orders.find(o => o._id === orderId);
      if (order && order.status === 'pending') {
        await axios.patch(`${API_URL}/api/orders/${orderId}`, {
          status: 'cancelled',
          paymentStatus: 'failed'
        });
        await fetchOrders();
      }
    } catch (err) {
      console.error('Failed to handle order expiry:', err);
    }
  };

  useEffect(() => {
    fetchOrders();
    // Refresh orders every minute
    const interval = setInterval(fetchOrders, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="order-container">
      <h2 className="order-heading">My Orders</h2>
      {error && <div className="error-msg">{error}</div>}
      {orders.map((order) => (
        <div className={`order-card ${order._id === orderId ? 'order-card-highlight' : ''}`} key={order._id}>
          <div className="order-header">
            <div className="order-info">
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Total:</strong> ₹{order.orderValue}</p>
              <p className={`order-status ${order.status}`}>
                <strong>Status:</strong> {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </p>
              {order.status === 'pending' && (
                <p className="payment-status">
                  <strong>Payment:</strong> {order.paymentStatus}
                </p>
              )}
            </div>
            {order.status === 'pending' && (
              <div className="order-actions">
                <CountdownTimer 
                  expiresAt={order.expiresAt} 
                  onExpire={() => handleOrderExpiry(order._id)}
                />
                <button 
                  className="pay-button"
                  onClick={() => handlePayment(order._id)}
                  disabled={paymentProcessing}>
                  {paymentProcessing ? 'Processing...' : 'Pay Now'}
                </button>
              </div>
            )}
          </div>
          <div className="order-table-wrapper">
            <table className="order-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.productId}>
                    <td>{item.productName}</td>
                    <td>₹{item.price}</td>
                    <td>{item.qty}</td>
                    <td>₹{item.qty * item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
