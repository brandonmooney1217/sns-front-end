import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { apiService } from '../services/apiService';
import { validateSubscriptionForm } from '../utils/validation';

interface SubscriptionFormData {
  email: string;
}

export const useSubscription = (onSuccess?: (message: string) => void, onError?: (error: string) => void) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    trigger
  } = useForm<SubscriptionFormData>({
    mode: 'onChange',
    defaultValues: {
      email: ''
    }
  });

  const email = watch('email');

  const validateForm = useCallback(async (data: SubscriptionFormData) => {
    const validation = validateSubscriptionForm(data.email);
    
    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      throw new Error(firstError.message);
    }
    
    return true;
  }, []);

  const onSubmit = useCallback(async (data: SubscriptionFormData) => {
    try {
      setIsLoading(true);
      setIsSubmitted(false);

      await validateForm(data);
      
      const message = await apiService.subscribeEmail(data.email);
      
      setIsSubmitted(true);
      reset();
      
      const successMessage = message || 'Email subscribed successfully! Check your email for confirmation.';
      onSuccess?.(successMessage);
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to subscribe email. Please try again.';
      onError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [validateForm, reset, onSuccess, onError]);

  const handleEmailValidation = useCallback(async () => {
    if (email) {
      await trigger('email');
    }
  }, [email, trigger]);

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isLoading,
    isSubmitted,
    email,
    handleEmailValidation,
    reset
  };
};