import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useContext, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../Components/AuthContext/AuthContext";

const SubscriptionForm = ({ subscription }) => {
  const { user } = useContext(AuthContext);

  const stripe = useStripe();
  const elements = useElements();

  const [error, setError] = useState("");
  if (!subscription) {
    return <span className="loading loading-spinner loading-xl"></span>;
  }

  const { price } = subscription;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    // 1. Create PaymentIntent from backend
    const { clientSecret } = await axios
      .post(
        "https://final-project-server-two-zeta.vercel.app/create-payment-intent",
        {
          amount: price * 100,
        }
      )
      .then((res) => res.data);

    // 2. Get card details
    const card = elements.getElement(CardElement);
    if (!card) return;

    // 3. Confirm payment
    const { error, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: { card },
      }
    );
    

    if (error) {
      setError(error.message);
    } else if (paymentIntent.status === "succeeded") {
      setError("");

      // 4. Save payment info + update badge
      await axios.post(
        "https://final-project-server-two-zeta.vercel.app/payments",
        {
          userEmail: user.email,
          subscriptionId: subscription._id,
          amount: paymentIntent.amount,
          paymentId: paymentIntent.id,
          status: paymentIntent.status,
          badge: subscription.badge,
        }
      );

      toast.success(`✅ Payment successful! You are now ${subscription.badge}`);
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-base-300 p-6 rounded-xl shadow-md w-full max-w-md mx-auto my-20 text-center"
      >
        <CardElement className="p-2 border rounded-xl"></CardElement>
        <button type="submit" className="btn btn-primary" disabled={!stripe}>
          Pay ৳ {price}
        </button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
    </div>
  );
};

export default SubscriptionForm;
