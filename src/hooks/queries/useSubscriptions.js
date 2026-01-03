import { useQuery } from '@tanstack/react-query';
import { subscriptionAPI } from '../../services/api';

/**
 * Fetch all subscription plans
 */
export function useSubscriptionPlans() {
    return useQuery({
        queryKey: ['subscription-plans'],
        queryFn: async () => {
            const response = await subscriptionAPI.getPlans();
            return response.data;
        },
        staleTime: 10 * 60 * 1000, // 10 minutes - plans don't change often
    });
}

/**
 * Fetch current user's subscription
 */
export function useCurrentSubscription() {
    return useQuery({
        queryKey: ['current-subscription'],
        queryFn: async () => {
            const response = await subscriptionAPI.getCurrentSubscription();
            return response.data;
        },
        retry: 1,
        // Don't retry on 404 (user might not have subscription)
        retryOnMount: false,
    });
}
