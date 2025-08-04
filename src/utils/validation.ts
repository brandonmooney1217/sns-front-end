import { ValidationResult, FormFieldError } from '../types/api';

export const validateEmail = (email: string): FormFieldError | null => {
  if (!email) {
    return { message: 'Email is required' };
  }
  
  if (!email.trim()) {
    return { message: 'Email cannot be empty' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { message: 'Please enter a valid email address' };
  }

  return null;
};

export const validateRequired = (value: string, fieldName: string): FormFieldError | null => {
  if (!value || !value.trim()) {
    return { message: `${fieldName} is required` };
  }
  return null;
};

export const validateMessageLength = (message: string, maxLength: number = 1000): FormFieldError | null => {
  if (!message) {
    return { message: 'Message is required' };
  }
  
  if (message.length > maxLength) {
    return { message: `Message must be ${maxLength} characters or less` };
  }
  
  return null;
};

export const validateSubjectLength = (subject: string, maxLength: number = 100): FormFieldError | null => {
  if (!subject) {
    return { message: 'Subject is required' };
  }
  
  if (subject.length > maxLength) {
    return { message: `Subject must be ${maxLength} characters or less` };
  }
  
  return null;
};

export const validateSubscriptionForm = (email: string): ValidationResult => {
  const errors: Record<string, FormFieldError> = {};
  
  const emailError = validateEmail(email);
  if (emailError) {
    errors.email = emailError;
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validatePublishMessageForm = (subject: string, body: string): ValidationResult => {
  const errors: Record<string, FormFieldError> = {};
  
  const subjectError = validateSubjectLength(subject);
  if (subjectError) {
    errors.subject = subjectError;
  }
  
  const bodyError = validateMessageLength(body);
  if (bodyError) {
    errors.body = bodyError;
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};