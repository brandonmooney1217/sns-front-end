# Frontend Implementation Guide - React TypeScript

This document outlines the requirements and implementation steps for creating a React TypeScript frontend for the SNS Subscription and Publishing application.

## Overview

The frontend will be a separate React TypeScript application that communicates with the Spring Boot backend via REST API calls. It will provide a user-friendly interface for email subscription management and message publishing to SNS topics.

## Prerequisites

- Node.js 18+ and npm
- Spring Boot backend running on `http://localhost:8080`
- CORS configuration enabled on backend

## Project Setup

### 1. Create React TypeScript Application

```bash
# Create new React app with TypeScript template
npx create-react-app sns-frontend --template typescript
cd sns-frontend

# Install required dependencies
npm install axios react-hook-form @types/react @types/react-dom
npm install --save-dev @types/axios

# Optional: UI framework (choose one)
npm install @mui/material @emotion/react @emotion/styled  # Material-UI
# OR
npm install tailwindcss  # Tailwind CSS
```

### 2. Project Structure

```
sns-frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── SubscriptionForm.tsx      # Email subscription form
│   │   ├── PublishMessageForm.tsx    # Message publishing form
│   │   ├── NotificationToast.tsx     # Success/error feedback
│   │   └── Layout.tsx                # Main layout component
│   ├── services/
│   │   └── apiService.ts             # HTTP client for backend API
│   ├── hooks/
│   │   ├── useSubscription.ts        # Custom hook for subscription logic
│   │   ├── usePublishMessage.ts      # Custom hook for publishing logic
│   │   └── useNotification.ts        # Custom hook for notifications
│   ├── types/
│   │   └── api.ts                    # TypeScript interfaces
│   ├── utils/
│   │   └── validation.ts             # Form validation utilities
│   ├── App.tsx
│   └── index.tsx
├── package.json
└── tsconfig.json
```

## Required Components Implementation

### 1. Email Subscription Form Component

**Requirements:**
- Email input field with validation
- Submit button with loading state
- Form validation (email format, required fields)
- Integration with backend `/subscribe` endpoint
- Success/error feedback display

**Key Features:**
- Real-time email validation
- Disable submit button during API call
- Clear form after successful submission
- Display confirmation message about email verification

### 2. Message Publishing Form Component

**Requirements:**
- Subject line input field
- Message body textarea
- Character count display
- Submit button with loading state
- Form validation (required fields)
- Integration with backend `/addMessage` endpoint

**Key Features:**
- Message length validation
- Rich text support (optional)
- Preview functionality (optional)
- Success feedback with message ID

### 3. Notification/Feedback System

**Requirements:**
- Toast notifications for success/error states
- Different styling for success vs error messages
- Auto-dismiss functionality
- Support for multiple simultaneous notifications

**Message Types:**
- Subscription success: "Email subscribed successfully! Check your email for confirmation."
- Subscription error: "Failed to subscribe email. Please try again."
- Publish success: "Message published successfully to all subscribers!"
- Publish error: "Failed to publish message. Please try again."

### 4. Error Handling Strategy

**Client-Side Error Handling:**
- Form validation errors
- Network connectivity issues
- API response error handling
- User-friendly error messages

**Server-Side Error Handling:**
- HTTP status code handling (400, 500, etc.)
- Parse backend error responses
- Fallback error messages for unknown errors

## Backend Integration Requirements

### 1. API Service Implementation

**Required API Methods:**
```typescript
// Subscribe email to SNS topic
subscribeEmail(email: string): Promise<string>

// Publish message to SNS topic  
publishMessage(body: string, subject: string): Promise<string>

// Optional: Create new topic
createTopic(topicName: string): Promise<string>
```

### 2. HTTP Client Configuration

**Requirements:**
- Axios configuration with base URL
- Request/response interceptors
- Error handling middleware
- Loading state management

### 3. CORS Configuration (Backend Changes Needed)

Add to Spring Boot `Controller.java`:
```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
public class Controller {
    // existing methods
}
```

## State Management

### 1. Component State
- Form input values
- Loading states for API calls
- Error states and messages
- Success feedback

### 2. Custom Hooks
- `useSubscription`: Manage email subscription logic
- `usePublishMessage`: Manage message publishing logic
- `useNotification`: Manage toast notifications

## Styling and UI/UX

### 1. Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Accessible form controls

### 2. User Experience
- Loading indicators during API calls
- Form validation feedback
- Clear success/error messaging
- Intuitive navigation between forms

### 3. Accessibility
- ARIA labels for form controls
- Keyboard navigation support
- Screen reader compatibility
- High contrast color scheme

## Development Workflow

### 1. Development Commands
```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Run linting
npm run lint
```

### 2. Testing Strategy
- Unit tests for components (Jest + React Testing Library)
- Integration tests for API service
- E2E tests for user workflows (optional)

### 3. Environment Configuration
```typescript
// src/config/environment.ts
export const config = {
  apiBaseUrl: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080',
  environment: process.env.NODE_ENV || 'development'
};
```

## Integration Points

### 1. API Endpoints to Integrate
- `POST /subscribe` - Email subscription
- `POST /addMessage` - Message publishing
- `POST /createTopic` - Topic creation (optional)

### 2. Data Flow
1. User fills out subscription form → API call → Success/error feedback
2. User fills out message form → API call → Success/error feedback
3. All interactions logged and displayed to user

### 3. Error Scenarios to Handle
- Network timeouts
- Invalid email format
- Empty message content
- Backend service unavailable
- AWS SNS service errors

## Success Criteria

The frontend implementation is complete when:

1. ✅ Email subscription form successfully integrates with backend
2. ✅ Message publishing form successfully integrates with backend  
3. ✅ Comprehensive error handling and user feedback
4. ✅ Responsive design works on mobile and desktop
5. ✅ Form validation prevents invalid submissions
6. ✅ Loading states provide clear user feedback
7. ✅ Success messages guide users through the workflow

## Next Steps

1. Set up React TypeScript project structure
2. Implement API service layer
3. Create subscription form component
4. Create message publishing form component
5. Implement notification system
6. Add error handling and validation
7. Style and optimize user experience
8. Test integration with Spring Boot backend
