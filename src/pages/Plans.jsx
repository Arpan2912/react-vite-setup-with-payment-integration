import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { subscriptionAPI } from '../services/api';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [processingPlanId, setProcessingPlanId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlansAndStatus();
  }, []);

  const fetchPlansAndStatus = async () => {
    try {
      setLoading(true);
      const [plansResponse, statusResponse] = await Promise.all([
        subscriptionAPI.getPlans(),
        subscriptionAPI.getSubscriptionStatus().catch(() => null),
      ]);

      // Handle API response format: { success: true, data: [...] }
      if (plansResponse.success && plansResponse.data) {
        // Format plans data
        const formattedPlans = plansResponse.data.map((plan) => ({
          id: plan.uuid || plan.id, // Use uuid as ID
          name: plan.name,
          price: parseFloat(plan.price),
          currency: plan.currency || 'USD',
          duration_days: plan.durationDays || plan.duration_days,
          is_active: plan.isActive !== undefined ? plan.isActive : plan.is_active,
        }));
        setPlans(formattedPlans);
      } else {
        setPlans([]);
      }

      // Handle subscription status
      if (statusResponse?.success && statusResponse?.data) {
        setCurrentSubscription(statusResponse.data);
      } else {
        setCurrentSubscription(null);
      }
    } catch (err) {
      setError('Failed to load plans. Please try again.');
      console.error('Error fetching plans:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = async (plan) => {
    if (processingPlanId) return;

    setProcessingPlanId(plan.id);
    setError('');

    try {
      // For Free Plan, activate directly
      if (plan.price === 0 || plan.price === '0.00') {
        const response = await subscriptionAPI.createSubscription(plan.id);

        if (!response.success) {
          throw new Error('Failed to create subscription');
        }

        await fetchPlansAndStatus();
        setProcessingPlanId(null);
        return;
      }

      // For paid plans, create subscription and initiate payment
      const subscriptionResponse = await subscriptionAPI.createSubscription(plan.id);

      if (!subscriptionResponse.success) {
        throw new Error('Failed to create subscription');
      }

      const subscription = subscriptionResponse.data;
      const orderResponse = await subscriptionAPI.createOrder(subscription.id);

      if (!orderResponse.success) {
        throw new Error('Failed to create payment order');
      }

      const { orderId, amount, currency } = orderResponse.data;

      // Check if Razorpay is loaded
      if (!window.Razorpay) {
        throw new Error('Razorpay SDK not loaded. Please refresh the page.');
      }

      // Load Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount,
        currency: currency,
        name: 'Viper',
        description: `${plan.name} Subscription`,
        order_id: orderId,
        handler: async (response) => {
          try {
            const verifyResponse = await subscriptionAPI.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              subscription_id: subscription.id,
            });

            if (verifyResponse.success) {
              await fetchPlansAndStatus();
              setProcessingPlanId(null);
            } else {
              throw new Error('Payment verification failed');
            }
          } catch (err) {
            setError('Payment verification failed. Please contact support.');
            setProcessingPlanId(null);
          }
        },
        modal: {
          ondismiss: () => {
            setProcessingPlanId(null);
          },
        },
        theme: {
          color: '#10b981',
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      setError(err.message || 'Failed to process subscription. Please try again.');
      setProcessingPlanId(null);
    }
  };

  const getPlanBadge = (plan) => {
    if (plan.price === 0) {
      return { text: 'FREE', color: 'bg-slate-500' };
    }
    if (plan.duration_days === 30) {
      return { text: 'MONTHLY', color: 'bg-emerald-500' };
    }
    if (plan.duration_days === 365) {
      return { text: 'YEARLY', color: 'bg-amber-400' };
    }
    return { text: 'PREMIUM', color: 'bg-blue-500' };
  };

  const getPlanFeatures = (plan) => {
    if (plan.price === 0) {
      return ['Basic access', 'Limited features', 'Community support'];
    }
    return [
      'Full access to all features',
      'Priority support',
      'Advanced analytics',
      'Export capabilities',
      plan.duration_days === 365 ? 'Save $69 vs monthly' : null,
    ].filter(Boolean);
  };

  const isCurrentPlan = (plan) => {
    if (!currentSubscription) return false;
    return currentSubscription.plan_id === plan.id && currentSubscription.status === 'active';
  };

  if (loading) {
    return (
      <>
        <div className="neural-bg"></div>
        <div className="grid-overlay"></div>
        <div
          className="min-h-screen flex items-center justify-center"
          style={{ backgroundColor: 'var(--color-background)' }}
        >
          <div
            className="text-lg font-bold animate-pulse"
            style={{ color: 'var(--color-primary)' }}
          >
            Loading plans...
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="neural-bg"></div>
      <div className="grid-overlay"></div>

      <div className="min-h-screen p-8" style={{ backgroundColor: 'var(--color-background)' }}>
        {/* Error Message */}
        {error && (
          <div className="max-w-7xl mx-auto mb-8">
            <div
              className="rounded-xl p-4"
              style={{
                backgroundColor: 'rgba(244, 63, 94, 0.1)',
                border: '1px solid rgba(244, 63, 94, 0.3)',
              }}
            >
              <p className="text-sm font-semibold" style={{ color: 'var(--color-error)' }}>
                {error}
              </p>
            </div>
          </div>
        )}

        {/* Plans Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan) => {
              const badge = getPlanBadge(plan);
              const features = getPlanFeatures(plan);
              const isCurrent = isCurrentPlan(plan);
              const isProcessing = processingPlanId === plan.id;

              return (
                <div
                  key={plan.id}
                  className="rounded-3xl p-8 flex flex-col transition-all hover:scale-105"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    border:
                      plan.duration_days === 365
                        ? '2px solid var(--color-warning)'
                        : '1px solid var(--color-border)',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  {/* Badge */}
                  <div className="mb-6">
                    <span
                      className={`${badge.color} text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider`}
                    >
                      {badge.text}
                    </span>
                    {plan.duration_days === 365 && (
                      <span
                        className="ml-2 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider"
                        style={{
                          backgroundColor: 'rgba(251, 191, 36, 0.2)',
                          color: 'var(--color-warning)',
                        }}
                      >
                        BEST VALUE
                      </span>
                    )}
                  </div>

                  {/* Plan Name */}
                  <h3
                    className="text-2xl font-black uppercase mb-2"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span
                        className="text-5xl font-black"
                        style={{ color: 'var(--color-primary)' }}
                      >
                        ${plan.price}
                      </span>
                      {plan.duration_days > 0 && (
                        <span className="text-sm" style={{ color: 'var(--color-textMuted)' }}>
                          / {plan.duration_days === 30 ? 'month' : 'year'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <svg
                          className="w-5 h-5 mt-0.5 flex-shrink-0"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          style={{ color: 'var(--color-success)' }}
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm" style={{ color: 'var(--color-text)' }}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Subscribe Button */}
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    disabled={isCurrent || isProcessing}
                    className="w-full py-4 rounded-xl font-black uppercase tracking-wider transition-all text-black"
                    style={{
                      backgroundColor: isCurrent
                        ? 'var(--color-textMuted)'
                        : 'var(--color-primary)',
                      opacity: isProcessing ? 0.7 : 1,
                      cursor: isCurrent || isProcessing ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {isCurrent ? 'CURRENT PLAN' : isProcessing ? 'PROCESSING...' : 'SUBSCRIBE'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Current Subscription Info */}
        {currentSubscription && (
          <div className="max-w-7xl mx-auto mt-12">
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                Current Subscription
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{ color: 'var(--color-textMuted)' }}
                  >
                    Status
                  </p>
                  <p
                    className="font-bold"
                    style={{
                      color:
                        currentSubscription.status === 'active'
                          ? 'var(--color-success)'
                          : 'var(--color-textMuted)',
                    }}
                  >
                    {currentSubscription.status?.toUpperCase()}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{ color: 'var(--color-textMuted)' }}
                  >
                    Start Date
                  </p>
                  <p className="font-bold" style={{ color: 'var(--color-text)' }}>
                    {new Date(currentSubscription.start_date).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{ color: 'var(--color-textMuted)' }}
                  >
                    End Date
                  </p>
                  <p className="font-bold" style={{ color: 'var(--color-text)' }}>
                    {new Date(currentSubscription.end_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Plans;
