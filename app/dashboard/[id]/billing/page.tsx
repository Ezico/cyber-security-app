"use client";
import { useState, useEffect } from "react";
import { fetchCompanySubscription } from "@/utils/billing";
import {
  FaCreditCard,
  FaReceipt,
  FaCrown,
  FaCheck,
  FaShieldAlt,
  FaExclamationTriangle,
  FaArrowRight,
} from "react-icons/fa";
import { useParams } from "next/navigation";
import { ca } from "date-fns/locale";
import Link from "next/link";
const BillingPage = () => {
  const [subscription, setSubscription] = useState<any>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const params = useParams(); // dynamic route param
  const slug = params?.id as string;

  useEffect(() => {
    const loadBilling = async () => {
      setLoading(true);
      try {
        // fetch subscription info from supabase
        const subscription = await fetchCompanySubscription(slug);
        setSubscription(subscription);
        console.log(subscription);
        // fetch invoices from stripe via API
        if (subscription?.stripe_customer_id) {
          const res = await fetch("/api/stripe/invoices", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ slug }),
          });
          const { invoices } = await res.json();
          console.log("Fetched invoices:", invoices);
          setInvoices(invoices);
        }
      } catch (err) {
        console.error("Error loading billing:", err);
      } finally {
        setLoading(false);
      }
    };

    loadBilling();
  }, []);

  const handleSubscribe = async () => {
    const successUrl = `${window.location.origin}/dashboard/${slug}/billing?success=true`;
    const cancelUrl = `${window.location.origin}/dashboard/${slug}/billing?canceled=true`;
    setProcessing(true);

    // console.log("here", cancelUrl, successUrl, slug);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug,
          successUrl,
          cancelUrl,
          priceId: "price_1SEIxFQn5TY65tsimTEbXIeT",
        }),
      });

      const { url, error } = await res.json();

      if (error) {
        throw new Error(error);
      }

      if (url) {
        window.location.href = url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (error) {
      console.error("Subscribe error:", error);
    } finally {
      setProcessing(false);
    }
  };

  const handlePortal = async () => {
    const cancelUrl = `${window.location.origin}/dashboard/${slug}/billing?canceled=true`;
    setProcessing(true);
    try {
      const res = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ slug: slug, cancelUrl: cancelUrl }),
      });

      const { url, error } = await res.json();

      if (error) {
        throw new Error(error);
      }

      if (url) {
        window.location.href = url;
      } else {
        throw new Error("No portal URL returned");
      }
    } catch (error) {
      console.error("Portal error:", error);
    } finally {
      setProcessing(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "past_due":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "canceled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Active";
      case "past_due":
        return "Past Due";
      case "canceled":
        return "Canceled";
      default:
        return "Unknown";
    }
  };

  const planFeatures = [
    "Unlimited student assessments",
    "Advanced analytics dashboard",
    "Custom company branding",
    "Priority email support",
  ];

  const isSubscriptionActive =
    subscription?.subscription_status === "active" ||
    subscription?.next_bill !== null ||
    (subscription?.stripe_customer_id !== null &&
      subscription?.stripe_customer_id !== null &&
      subscription?.stripe_subscription_id !== null);
  const isSubscriptionCanceled =
    subscription?.subscription_status === "canceled";
  const isFirstTimeUser = !subscription?.stripe_subscription_id;
  const hasPreviousSubscription = subscription?.stripe_subscription_id !== null;

  if (loading) {
    return <BillingSkeletonLoader />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Billing & Subscription
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your subscription and billing information
          </p>
        </div>

        {/* First-time User Alert */}
        {isFirstTimeUser && (
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <FaCrown className="h-5 w-5 text-blue-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  <span className="font-medium">Get started with CCPF!</span>{" "}
                  Subscribe to unlock unlimited assessments and advanced
                  features.
                </p>
                <div className="mt-2">
                  <button
                    onClick={handleSubscribe}
                    disabled={processing}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium flex items-center"
                  >
                    {processing ? "Processing..." : "Start Subscription"}
                    <FaArrowRight className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Canceled Subscription Alert */}
        {isSubscriptionCanceled && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <FaExclamationTriangle className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <span className="font-medium">
                    Your subscription has been canceled.
                  </span>{" "}
                  You can resubscribe to regain access to all features.
                </p>
                <div className="mt-2">
                  <button
                    onClick={handleSubscribe}
                    disabled={processing}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded text-sm font-medium flex items-center"
                  >
                    {processing ? "Processing..." : "Subscribe Again"}
                    <FaArrowRight className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Current Subscription & Plan Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current/Previous Subscription Card */}
            {hasPreviousSubscription && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-medium text-gray-900">
                    {isSubscriptionActive
                      ? "Current Subscription"
                      : "Previous Subscription"}
                  </h2>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                      subscription?.subscription_status
                    )}`}
                  >
                    {getStatusText(subscription?.subscription_status)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      $25 {subscription?.subscription_plan}
                    </h3>

                    {isSubscriptionActive && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-600">
                          Next billing date
                        </p>
                        <p className="text-gray-900 font-medium">
                          {new Date(
                            subscription?.next_bill
                          ).toLocaleDateString()}
                        </p>
                      </div>
                    )}

                    {/* {isSubscriptionCanceled && subscription.canceled_at && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-600">Canceled on</p>
                        <p className="text-gray-900 font-medium">
                          {new Date(subscription.canceled_at).toLocaleDateString()}
                        </p>
                      </div>
                    )} */}

                    <div>
                      <p className="text-sm text-gray-600">Billing cycle</p>
                      <p className="text-gray-900 font-medium capitalize">
                        {subscription.subscription_plan}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="mb-4">
                      <p className="text-sm text-gray-600">
                        {isSubscriptionActive
                          ? "Current plan"
                          : "Previous plan"}
                      </p>
                      <p className="text-2xl font-bold text-gray-900">
                        $25
                        <span className="text-sm font-normal text-gray-600">
                          /month
                        </span>
                      </p>
                    </div>

                    {isSubscriptionActive ? (
                      <>
                        <button
                          onClick={handlePortal}
                          disabled={processing}
                          className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center mb-3"
                        >
                          <FaCreditCard className="mr-2" />
                          {processing ? "Processing..." : "Manage Subscription"}
                        </button>
                        <p className="text-xs text-gray-500 text-center">
                          Update payment method or cancel subscription
                        </p>
                      </>
                    ) : (
                      <button
                        onClick={handleSubscribe}
                        disabled={processing}
                        className="w-full px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors flex items-center justify-center mb-3"
                      >
                        <FaCrown className="mr-2" />
                        {processing ? "Processing..." : "Subscribe Again"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Plan Features */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-6">
                {isSubscriptionActive
                  ? "Your Plan Includes"
                  : "Subscription Plan"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {planFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <FaCheck className="text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start">
                  <FaCrown className="text-blue-800 text-lg mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-blue-900 mb-1">
                      Unlimited Usage
                    </h4>
                    <p className="text-blue-800 text-sm">
                      {isSubscriptionActive
                        ? "Your monthly subscription includes unlimited assessments and team members. No hidden fees or per-seat charges."
                        : "Subscribe today to get unlimited assessments and team members. No hidden fees or per-seat charges."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Subscribe CTA for first-time users and canceled subscriptions */}
              {!isSubscriptionActive && (
                <div className="mt-6 text-center">
                  <button
                    onClick={handleSubscribe}
                    disabled={processing}
                    className="px-6 py-3 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors font-medium flex items-center justify-center mx-auto"
                  >
                    <FaCrown className="mr-2" />
                    {processing
                      ? "Processing..."
                      : isFirstTimeUser
                      ? "Start Subscription - $29/month"
                      : "Subscribe Again - $29/month"}
                  </button>
                  <p className="text-sm text-gray-500 mt-2">
                    {isFirstTimeUser
                      ? "Start your subscription to unlock all features"
                      : "Resubscribe to regain access to all features"}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Actions & History */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                {isSubscriptionActive ? (
                  <button
                    onClick={handlePortal}
                    disabled={processing}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors flex items-center"
                  >
                    <FaCreditCard className="mr-3 text-gray-400" />
                    <span>Billing Portal</span>
                  </button>
                ) : (
                  <button
                    onClick={handleSubscribe}
                    disabled={processing}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors flex items-center"
                  >
                    <FaCrown className="mr-3 text-gray-400" />
                    <span>
                      {isFirstTimeUser
                        ? "Start Subscription"
                        : "Subscribe Again"}
                    </span>
                  </button>
                )}

                {/* Only show invoices if user has billing history */}
                {hasPreviousSubscription && (
                  <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors flex items-center">
                    <FaReceipt className="mr-3 text-gray-400" />
                    <span>Download Invoices</span>
                  </button>
                )}
              </div>
            </div>

            {/* Billing History - Only show if there are invoices */}
            {invoices.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Billing History
                </h3>
                <div className="space-y-4">
                  {invoices.slice(0, 3).map((invoice) => (
                    <div
                      key={invoice.id}
                      className="flex items-center justify-between py-2"
                    >
                      <div>
                        <p className="font-medium text-gray-900">
                          ${(invoice.amount / 100).toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(invoice.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            invoice.status === "paid"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {invoice.status}
                        </span>
                        <a
                          href={invoice.pdf_url}
                          className="text-blue-800 hover:text-blue-900 text-sm font-medium"
                        >
                          PDF
                        </a>
                      </div>
                    </div>
                  ))}
                  {invoices.length > 3 && (
                    <button className="w-full text-center text-blue-800 hover:text-blue-900 font-medium py-2">
                      View All Invoices
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Support Card */}
            <div className="bg-blue-50 rounded-xl shadow-md p-6 border border-blue-200">
              <div className="flex items-start">
                <FaShieldAlt className="text-blue-800 text-xl mr-3 mt-1" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Need Help?</h4>
                  <p className="text-blue-800 text-sm mb-3">
                    Our support team is here to help with any billing questions.
                  </p>
                  <Link
                    href="https://cybercareerpaths.as.me/"
                    passHref
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="text-blue-800 hover:text-blue-900 font-medium text-sm">
                      Contact Support ›
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Skeleton loader component
const BillingSkeletonLoader = () => (
  <div className="min-h-screen bg-gray-50 py-8">
    <div className="mx-auto px-4">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 h-64"></div>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 h-48"></div>
            <div className="bg-white rounded-xl p-6 h-32"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default BillingPage;
