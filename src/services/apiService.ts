import axios from 'axios';
import { config } from '../config/environment';
import {
  SubscribeResponse,
  PublishMessageResponse,
  CreateTopicResponse,
  ApiError
} from '../types/api';

const apiClient = axios.create({
  baseURL: config.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

apiClient.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response: any) => {
    console.log(`Response received: ${response.status}`);
    return response;
  },
  (error: any) => {
    const apiError: ApiError = {
      message: 'An error occurred',
      status: error.response?.status,
    };

    if (error.response?.data && typeof error.response.data === 'object') {
      const errorData = error.response.data as any;
      apiError.message = errorData.message || errorData.error || 'Server error occurred';
    } else if (error.message) {
      apiError.message = error.message;
    }

    if (error.code === 'ECONNABORTED') {
      apiError.message = 'Request timeout. Please check your connection and try again.';
    } else if (error.code === 'NETWORK_ERROR') {
      apiError.message = 'Network error. Please check your connection and try again.';
    }

    return Promise.reject(apiError);
  }
);

export const apiService = {
  async subscribeEmail(email: string): Promise<string> {
    try {
      const response = await apiClient.post<SubscribeResponse>('/subscribe', null, {
        params: { email }
      });
      return response.data.message;
    } catch (error) {
      const apiError = error as ApiError;
      throw new Error(apiError.message || 'Failed to subscribe email. Please try again.');
    }
  },

  async publishMessage(body: string, subject: string): Promise<string> {
    try {
      const response = await apiClient.post<PublishMessageResponse>('/addMessage', null, {
        params: { body, subject }
      });
      return response.data.message;
    } catch (error) {
      const apiError = error as ApiError;
      throw new Error(apiError.message || 'Failed to publish message. Please try again.');
    }
  },

  async createTopic(topicName: string): Promise<string> {
    try {
      const response = await apiClient.post<CreateTopicResponse>('/createTopic', null, {
        params: { topicName }
      });
      return response.data.message;
    } catch (error) {
      const apiError = error as ApiError;
      throw new Error(apiError.message || 'Failed to create topic. Please try again.');
    }
  }
};