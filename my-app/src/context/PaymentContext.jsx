import { createContext, useReducer, useContext } from "react";
import axios from "axios";
import UserContext from "./UserContext.js"; 

export const PaymentContext = createContext();

const initialState = {
  checkoutId: null,
  clientSecret: null,
  loading: false,
  error: null,
  success: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload, error: null };
    case "SET_CHECKOUT":
      return { ...state, checkoutId: action.payload };
    case "SET_INTENT":
      return { ...state, clientSecret: action.payload };
    case "SUCCESS":
      return { ...state, success: true, loading: false };
    case "ERROR":
      return {
        ...state,
        error:
          action.payload?.msg ||
          action.payload?.message ||
          action.payload?.error ||
          action.payload ||
          null,
        loading: false,
      };
    default:
      return state;
  }
};

export const PaymentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { token } = useContext(UserContext);

  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const createCheckout = async (userData, cartItems) => {
  dispatch({ type: "SET_LOADING", payload: true });
  try {
    const res = await axios.post(
      "http://127.0.0.1:5000/checkout",
      {
        ...userData,
        items: cartItems.map(({ product_id, quantity }) => ({
          product_id,
          quantity,
        })),
      },
      { headers }
    );
    dispatch({ type: "SET_CHECKOUT", payload: res.data.checkout_id });
    return {
      checkout_id: res.data.checkout_id,
      total_amount: res.data.total_amount,
    };
  } catch (err) {
    dispatch({
      type: "ERROR",
      payload:
        err.response?.data?.msg ||
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message,
    });
    return null;
  } finally {
    dispatch({ type: "SET_LOADING", payload: false });
  }
};


  const createPaymentIntent = async (amount) => {
  dispatch({ type: "SET_LOADING", payload: true });
  try {
    const res = await axios.post(
      "http://127.0.0.1:5000/create-payment-intent",
      { amount: Math.round(amount * 100), currency: "eur" },
      {
        headers: {
          ...headers,
          "Content-Type": "application/json",
        },
      }
    );
    dispatch({ type: "SET_INTENT", payload: res.data.client_secret });
    return res.data.client_secret;
  } catch (err) {
    dispatch({
      type: "ERROR",
      payload:
        err.response?.data?.msg ||
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message,
    });
    return null;
  } finally {
    dispatch({ type: "SET_LOADING", payload: false });
  }
};

 const confirmPayment = async (stripe, clientSecret, cardElement, billingDetails, checkoutId) => {
  dispatch({ type: "SET_LOADING", payload: true });
  try {
    if (!stripe) throw new Error("Stripe.js has not loaded");

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: billingDetails,
      },
    });

    if (error) throw error;

    console.log("Confirming payment with:", {
      checkout_id: checkoutId,
      payment_intent_id: paymentIntent.id,
    });

    await axios.post(
      "http://127.0.0.1:5000/payment",
      {
        checkout_id: checkoutId,
        payment_intent_id: paymentIntent.id,
      },
      { headers }
    );

    dispatch({ type: "SUCCESS" });
    return paymentIntent;
  } catch (err) {
    dispatch({ type: "ERROR", payload: err.message });
    throw err;
  } finally {
    dispatch({ type: "SET_LOADING", payload: false });
  }
};


  return (
    <PaymentContext.Provider
      value={{
        ...state,
        createCheckout,
        createPaymentIntent,
        confirmPayment,
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};

export const usePayment = () => useContext(PaymentContext);
