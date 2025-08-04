import { useState, useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { apiService } from '../services/apiService';
import { validatePublishMessageForm } from '../utils/validation';

interface PublishMessageFormData {
  subject: string;
  body: string;
}

const MAX_SUBJECT_LENGTH = 100;
const MAX_BODY_LENGTH = 1000;

export const usePublishMessage = (onSuccess?: (message: string) => void, onError?: (error: string) => void) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    trigger
  } = useForm<PublishMessageFormData>({
    mode: 'onChange',
    defaultValues: {
      subject: '',
      body: ''
    }
  });

  const subject = watch('subject');
  const body = watch('body');

  const subjectCharacterCount = useMemo(() => ({
    current: subject?.length || 0,
    remaining: MAX_SUBJECT_LENGTH - (subject?.length || 0),
    max: MAX_SUBJECT_LENGTH
  }), [subject]);

  const bodyCharacterCount = useMemo(() => ({
    current: body?.length || 0,
    remaining: MAX_BODY_LENGTH - (body?.length || 0),
    max: MAX_BODY_LENGTH
  }), [body]);

  const validateForm = useCallback(async (data: PublishMessageFormData) => {
    const validation = validatePublishMessageForm(data.subject, data.body);
    
    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      throw new Error(firstError.message);
    }
    
    return true;
  }, []);

  const onSubmit = useCallback(async (data: PublishMessageFormData) => {
    try {
      setIsLoading(true);
      setIsSubmitted(false);

      await validateForm(data);
      
      const message = await apiService.publishMessage(data.body, data.subject);
      
      setIsSubmitted(true);
      reset();
      
      const successMessage = message || 'Message published successfully to all subscribers!';
      onSuccess?.(successMessage);
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to publish message. Please try again.';
      onError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [validateForm, reset, onSuccess, onError]);

  const handleFieldValidation = useCallback(async (fieldName: keyof PublishMessageFormData) => {
    await trigger(fieldName);
  }, [trigger]);

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isLoading,
    isSubmitted,
    subject,
    body,
    subjectCharacterCount,
    bodyCharacterCount,
    handleFieldValidation,
    reset
  };
};