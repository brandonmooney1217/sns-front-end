export interface SubscribeRequest {
  email: string;
}

export interface SubscribeResponse {
  message: string;
  subscriptionArn?: string;
}

export interface PublishMessageRequest {
  subject: string;
  body: string;
}

export interface PublishMessageResponse {
  message: string;
  messageId?: string;
}

export interface CreateTopicRequest {
  topicName: string;
}

export interface CreateTopicResponse {
  message: string;
  topicArn?: string;
}

export interface ApiError {
  message: string;
  status?: number;
}

export interface NotificationData {
  id: string;
  type: 'success' | 'error';
  message: string;
  autoClose?: boolean;
  duration?: number;
}

export interface FormFieldError {
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, FormFieldError>;
}