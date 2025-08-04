import React from 'react';
import { useSubscription } from '../hooks/useSubscription';

interface SubscriptionFormProps {
  onSuccess?: (message: string) => void;
  onError?: (error: string) => void;
}

const SubscriptionForm: React.FC<SubscriptionFormProps> = ({ onSuccess, onError }) => {
  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    isSubmitted,
    email,
    handleEmailValidation
  } = useSubscription(onSuccess, onError);

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Subscribe to Email Notifications</h2>
        <p>Enter your email address to receive notifications when new messages are published.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="subscription-form" noValidate>
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address <span className="required">*</span>
          </label>
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email address'
              },
              onBlur: handleEmailValidation
            })}
            type="email"
            id="email"
            className={`form-input ${errors.email ? 'error' : ''} ${email && !errors.email ? 'valid' : ''}`}
            placeholder="Enter your email address"
            disabled={isLoading}
            autoComplete="email"
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <div id="email-error" className="error-message" role="alert">
              {errors.email.message}
            </div>
          )}
        </div>

        <button
          type="submit"
          className={`submit-button ${isLoading ? 'loading' : ''}`}
          disabled={isLoading || !email || !!errors.email}
          aria-describedby="submit-status"
        >
          {isLoading ? (
            <>
              <span className="loading-spinner" aria-hidden="true"></span>
              Subscribing...
            </>
          ) : (
            'Subscribe to Notifications'
          )}
        </button>

        {isSubmitted && (
          <div className="success-message" role="status" aria-live="polite">
            Successfully subscribed! Please check your email for confirmation.
          </div>
        )}

        <div className="form-footer">
          <p className="disclaimer">
            By subscribing, you agree to receive email notifications. 
            You can unsubscribe at any time by clicking the unsubscribe link in any email.
          </p>
        </div>
      </form>
    </div>
  );
};

export default SubscriptionForm;