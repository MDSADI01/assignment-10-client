import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import React, { useEffect, useState } from "react";
import SubscriptionForm from "./SubscriptionForm";
import { useParams } from "react-router";

const stripePromise = loadStripe(import.meta.env.VITE_PAYMENT_KEY);

const SubscriptionPayment = () => {
  const { id } = useParams(); // subscriptionId from route
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    fetch(`https://final-project-server-two-zeta.vercel.app/subscription/${id}`)
      .then((res) => res.json())
      .then((data) => setSubscription(data))
      .catch((err) => console.error("Error fetching subscription:", err));
  }, [id]);

  return (
    <div>
      <h1 className="text-center text-2xl mt-10 font-extrabold">
        Pay With Your Card
      </h1>
      <Elements stripe={stripePromise}>
        <SubscriptionForm subscription={subscription}></SubscriptionForm>
      </Elements>
    </div>
  );
};

export default SubscriptionPayment;
