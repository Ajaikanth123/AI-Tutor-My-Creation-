"use server";

import { getCurrentUser, getUserId } from "@/lib/firebase-admin";

import { getUserSubscription } from "@/db/queries-firebase";
import { stripe } from "@/lib/stripe";
import { absoluteUrl } from "@/lib/utils";

const returnUrl = absoluteUrl("/shop");

export const createStripeUrl = async () => {
  const userId = await getUserId();
  const user = await getCurrentUser();

  if (!userId || !user) throw new Error("Unauthorized.");

  const userSubscription = await getUserSubscription();

  // redirect user to customer portal who already have a subscription
  if (userSubscription && userSubscription.stripeCustomerId) {
    const stripeSession = await stripe.billingPortal.sessions.create({
      customer: userSubscription.stripeCustomerId,
      return_url: returnUrl,
    });

    return { data: stripeSession.url };
  }

  // checkout - temporarily disabled until Firebase Admin is properly set up
  throw new Error("Stripe checkout temporarily disabled. Please set up Firebase Admin SDK.");

  // Uncomment when Firebase Admin is configured:
  /*
  const stripeSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: user.email,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "USD",
          product_data: {
            name: "Lingo Pro",
            description: "Unlimited hearts.",
          },
          unit_amount: 2000, // $20.00 USD
          recurring: {
            interval: "month",
          },
        },
      },
    ],
    metadata: {
      userId,
    },
    success_url: returnUrl,
    cancel_url: returnUrl,
  });

  return { data: stripeSession.url };
  */
};

export const checkSubscription = async () => {
  const userId = await getUserId();

  if (!userId) {
    return false;
  }

  const userSubscription = await getUserSubscription();

  const isValid =
    userSubscription &&
    userSubscription.stripePriceId &&
    userSubscription.stripeCurrentPeriodEnd?.getTime()! + 86_400_000 >
      Date.now();

  return !!isValid;
};