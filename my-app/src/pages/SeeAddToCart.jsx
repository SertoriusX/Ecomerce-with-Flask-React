import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function SeeAddToCart() {
  const { items, loading, error, increase, reduce, remove } = useContext(CartContext);
  const navigate = useNavigate();

  if (loading) return <div>Loading cart...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!items.length) return <div>Your cart is empty</div>;

  return (
    <div className="container my-5">
      <h2 className="mb-4">Your Cart</h2>

      <table className="table table-bordered align-middle">
        <thead>
          <tr>
            <th>Product</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.cart_id}>
              <td>
                <img
                  src={`http://127.0.0.1:5000/uploads/${item.product_img}`}
                  alt={item.product_name}
                  style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "5px" }}
                />
              </td>
              <td>{item.product_name}</td>
              <td>€{item.price.toFixed(2)}</td>
              <td>
                <div className="d-flex align-items-center">
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => reduce(item.product_id, item.quantity)}
                    disabled={loading || item.quantity <= 1}
                  >
                    -
                  </button>
                  <input
                    type="text"
                    readOnly
                    value={item.quantity}
                    className="form-control form-control-sm mx-1 text-center"
                    style={{ width: "50px" }}
                  />
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => increase(item.product_id)}
                    disabled={loading}
                  >
                    +
                  </button>
                </div>
              </td>
              <td>€{(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => remove(item.product_id)}
                  disabled={loading}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="d-flex justify-content-between align-items-center mt-4">
        <button
          className="btn btn-primary"
          onClick={() => navigate("/checkout")}
          disabled={loading || items.length === 0}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
