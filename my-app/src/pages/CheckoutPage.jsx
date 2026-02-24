import React, { useState, useContext } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";
import { usePayment } from "../context/PaymentContext";

const countryOptions = [
  { code: "ES", name: "Spain" },
  { code: "US", name: "United States" },
  { code: "FR", name: "France" },
  { code: "DE", name: "Germany" },
];

export default function CheckoutPage() {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { token } = useContext(UserContext);
  const { items: cartItems } = useContext(CartContext);
  const { createCheckout, createPaymentIntent, confirmPayment, loading, error, success } = usePayment();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    address: "",
    city_id: 1,
    country: "ES", 
    zip_code: "",
  });

  const [cardComplete, setCardComplete] = useState(false);
  const [message, setMessage] = useState("");

  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!stripe || !elements) {
      setMessage("Stripe.js has not loaded yet.");
      return;
    }

    if (cartItems.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    if (!cardComplete) {
      setMessage("Please enter complete card details.");
      return;
    }

    try {
      const checkoutResponse = await createCheckout(form, cartItems);
      console.log("Checkout response:", checkoutResponse);

      if (!checkoutResponse) throw new Error("Checkout creation failed.");

      const { checkout_id, total_amount } = checkoutResponse;

      if (!total_amount || total_amount <= 0) {
        throw new Error("Invalid total amount.");
      }

      const clientSecret = await createPaymentIntent(total_amount);
      if (!clientSecret) throw new Error("Payment intent creation failed.");

      const cardElement = elements.getElement(CardElement);
      const billingDetails = {
        name: `${form.first_name} ${form.last_name}`,
        address: {
          line1: form.address,
          postal_code: form.zip_code,
          country: form.country,
        },
      };

      const paymentIntent = await confirmPayment(
        stripe,
        clientSecret,
        cardElement,
        billingDetails,
        checkout_id 
      );

      if (paymentIntent.status === "succeeded") {
        setMessage("🎉 Payment successful!");
        navigate("/productList");
      } else {
        setMessage(`Payment status: ${paymentIntent.status}`);
      }
    } catch (err) {
      setMessage(err.message || "Payment failed, please try again.");
    }
  };

return (
  <div className="container my-5">
    <div className="row justify-content-center">
      <div className="col-lg-8">

        <div className="card shadow border-0">
          <div className="card-body p-4">

            <h3 className="mb-4 text-center fw-bold">
              Checkout
            </h3>

            <form onSubmit={handleSubmit}>

              <div className="row g-3">

                <div className="col-md-6">
                  <input
                    type="text"
                    name="first_name"
                    className="form-control"
                    placeholder="First Name"
                    value={form.first_name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="last_name"
                    className="form-control"
                    placeholder="Last Name"
                    value={form.last_name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <input
                    type="text"
                    name="address"
                    className="form-control"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="zip_code"
                    className="form-control"
                    placeholder="ZIP Code"
                    value={form.zip_code}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <select
                    name="country"
                    className="form-select"
                    value={form.country}
                    onChange={handleInputChange}
                    required
                  >
                    {countryOptions.map(({ code, name }) => (
                      <option key={code} value={code}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Stripe Card */}
              <div className="mt-4">
                <label className="form-label fw-semibold">
                  Card Details
                </label>
                <div
                  className="p-3 border rounded bg-light"
                >
                  <CardElement
                    options={{
                      style: {
                        base: {
                          fontSize: "16px",
                          color: "#32325d",
                          "::placeholder": {
                            color: "#aab7c4",
                          },
                        },
                        invalid: {
                          color: "#fa755a",
                        },
                      },
                    }}
                    onChange={(e) => setCardComplete(e.complete)}
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="mt-4 p-3 bg-light rounded">
                <div className="d-flex justify-content-between">
                  <span className="fw-semibold">Total:</span>
                  <span className="fw-bold fs-5">
                    €{totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!stripe || loading || cartItems.length === 0 || !cardComplete}
                className="btn btn-dark w-100 mt-4 py-2"
              >
                {loading ? "Processing..." : `Pay €${totalAmount.toFixed(2)}`}
              </button>

            </form>

            {/* Messages */}
            {message && (
              <div
                className={`alert mt-3 ${
                  message.includes("successful")
                    ? "alert-success"
                    : "alert-danger"
                }`}
              >
                {message}
              </div>
            )}

            {error && (
              <div className="alert alert-danger mt-3">
                {error}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  </div>
);
}
