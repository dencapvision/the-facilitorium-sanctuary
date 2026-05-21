'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

// Shared state to deduplicate database queries and realtime subscriptions across multiple hook instances
let globalIsVIP: boolean | null = null;
let globalLoading = true;
let isFetching = false;
const listeners = new Set<(state: { isVIP: boolean | null; loading: boolean }) => void>();
let subscriptionChannel: any = null;

/**
 * Fetches the user's VIP status from the subscriptions table.
 * Only allows one active network request at a time.
 */
async function checkStatus() {
  if (isFetching) return;
  isFetching = true;
  
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      updateState(false, false);
      return;
    }

    const { data, error } = await supabase
      .from('subscriptions')
      .select('status, expiry_date')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .gt('expiry_date', new Date().toISOString())
      .maybeSingle();

    if (error) {
      console.error('Error fetching subscription status:', error);
      updateState(false, false);
    } else {
      updateState(!!data, false);
    }
  } catch (err) {
    console.error('Unexpected error in checkStatus:', err);
    updateState(false, false);
  } finally {
    isFetching = false;
  }
}

/**
 * Updates the global state and notifies all active listeners (hook instances).
 */
function updateState(isVIP: boolean | null, loading: boolean) {
  globalIsVIP = isVIP;
  globalLoading = loading;
  listeners.forEach((listener) => listener({ isVIP, loading }));
}

/**
 * Sets up a single, shared realtime subscription for all instances.
 */
function setupRealtime() {
  if (subscriptionChannel) return;

  const uniqueChannelName = `subscription_updates_shared_${Math.random().toString(36).substring(2, 15)}`;
  subscriptionChannel = supabase
    .channel(uniqueChannelName)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'subscriptions' },
      () => {
        // Clear status and refetch when a change is detected in subscriptions
        checkStatus();
      }
    )
    .subscribe();
}

/**
 * Custom hook to check if the current authenticated user has an active VIP subscription.
 * Shares the fetching logic and real-time subscription among all consumers (e.g. CourseCards).
 */
export function useVIPStatus() {
  const [state, setState] = useState({
    isVIP: globalIsVIP,
    loading: globalLoading,
  });

  useEffect(() => {
    const handleStateChange = (newState: { isVIP: boolean | null; loading: boolean }) => {
      setState(newState);
    };

    listeners.add(handleStateChange);

    // If it's the first listener or we haven't fetched yet, trigger fetch and setup realtime
    if (globalLoading && !isFetching) {
      checkStatus();
    }
    
    setupRealtime();

    return () => {
      listeners.delete(handleStateChange);
      
      // Clean up realtime subscription only if there are no active consumers left
      if (listeners.size === 0 && subscriptionChannel) {
        supabase.removeChannel(subscriptionChannel);
        subscriptionChannel = null;
        // Reset states so it refetches next time it mounts
        globalIsVIP = null;
        globalLoading = true;
      }
    };
  }, []);

  return { isVIP: state.isVIP, loading: state.loading };
}

