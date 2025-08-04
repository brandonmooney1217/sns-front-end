import React from 'react';
import { usePublishMessage } from '../hooks/usePublishMessage';

interface PublishMessageFormProps {
  onSuccess?: (message: string) => void;
  onError?: (error: string) => void;
}

const PublishMessageForm: React.FC<PublishMessageFormProps> = ({ onSuccess, onError }) => {
  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    isSubmitted,
    subject,
    body,
    subjectCharacterCount,
    bodyCharacterCount,
    handleFieldValidation
  } = usePublishMessage(onSuccess, onError);

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Publish Message</h2>
        <p>Send a message to all subscribers via SNS notifications.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="publish-form" noValidate>
        <div className="form-group">
          <label htmlFor="subject" className="form-label">
            Subject <span className="required">*</span>
          </label>
          <input
            {...register('subject', {
              required: 'Subject is required',
              maxLength: {
                value: 100,
                message: 'Subject must be 100 characters or less'
              },
              onBlur: () => handleFieldValidation('subject')
            })}
            type="text"
            id="subject"
            className={`form-input ${errors.subject ? 'error' : ''} ${subject && !errors.subject ? 'valid' : ''}`}
            placeholder="Enter message subject"
            disabled={isLoading}
            autoComplete="off"
            aria-describedby={errors.subject ? 'subject-error' : 'subject-count'}
          />
          <div className="input-footer">
            <div 
              id="subject-count" 
              className={`character-count ${subjectCharacterCount.remaining < 10 ? 'warning' : ''}`}
            >
              {subjectCharacterCount.current}/{subjectCharacterCount.max} characters
            </div>
          </div>
          {errors.subject && (
            <div id="subject-error" className="error-message" role="alert">
              {errors.subject.message}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="body" className="form-label">
            Message Body <span className="required">*</span>
          </label>
          <textarea
            {...register('body', {
              required: 'Message body is required',
              maxLength: {
                value: 1000,
                message: 'Message body must be 1000 characters or less'
              },
              onBlur: () => handleFieldValidation('body')
            })}
            id="body"
            rows={8}
            className={`form-textarea ${errors.body ? 'error' : ''} ${body && !errors.body ? 'valid' : ''}`}
            placeholder="Enter your message content here..."
            disabled={isLoading}
            aria-describedby={errors.body ? 'body-error' : 'body-count'}
          />
          <div className="input-footer">
            <div 
              id="body-count" 
              className={`character-count ${bodyCharacterCount.remaining < 50 ? 'warning' : ''}`}
            >
              {bodyCharacterCount.current}/{bodyCharacterCount.max} characters
            </div>
          </div>
          {errors.body && (
            <div id="body-error" className="error-message" role="alert">
              {errors.body.message}
            </div>
          )}
        </div>

        <button
          type="submit"
          className={`submit-button ${isLoading ? 'loading' : ''}`}
          disabled={isLoading || !subject || !body || !!errors.subject || !!errors.body}
          aria-describedby="submit-status"
        >
          {isLoading ? (
            <>
              <span className="loading-spinner" aria-hidden="true"></span>
              Publishing Message...
            </>
          ) : (
            'Publish Message'
          )}
        </button>

        {isSubmitted && (
          <div className="success-message" role="status" aria-live="polite">
            Message published successfully to all subscribers!
          </div>
        )}

        <div className="form-footer">
          <p className="disclaimer">
            This message will be sent to all subscribers immediately. 
            Please review your content before publishing.
          </p>
        </div>
      </form>
    </div>
  );
};

export default PublishMessageForm;