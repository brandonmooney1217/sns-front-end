# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm start

# Build for production
npm run build

# Run tests
npm test

# Note: No lint script available in package.json - uses ESLint through react-scripts
```

## Project Architecture

This is a **fully implemented** React TypeScript frontend for an SNS Subscription and Publishing application that communicates with a Spring Boot backend via REST API using request parameters.

### Core Architecture
- **Frontend**: React 19.1.1 + TypeScript SPA with tabbed interface
- **Backend Integration**: REST API calls to Spring Boot backend at `http://localhost:8080`
- **State Management**: React hooks with custom hooks for business logic separation
- **Form Handling**: react-hook-form 7.62.0 for validation and state management
- **HTTP Client**: Axios 1.11.0 with interceptors and error handling
- **Styling**: Custom CSS with responsive design and accessibility features

### Critical Backend Integration Details
The Spring Boot backend expects **request parameters**, not JSON body. API service sends data as query parameters:

```typescript
// Email subscription
POST /subscribe?email=user@example.com

// Message publishing  
POST /addMessage?subject=...&body=...

// Topic creation
POST /createTopic?topicName=...
```

### Application Structure
The app features a tabbed interface with two main sections:
1. **Subscribe Tab**: Email subscription form with real-time validation
2. **Publish Tab**: Message publishing form with character limits (100 chars subject, 1000 chars body)

Both forms include loading states, comprehensive error handling, and toast notifications for user feedback.

### Key Custom Hooks Architecture
- `useNotification()`: Manages toast notification state with auto-dismiss
- `useSubscription()`: Handles email subscription logic and form state
- `usePublishMessage()`: Manages message publishing with character counting
- Form validation uses both react-hook-form validation and custom validation utilities

### Environment Configuration
API base URL configuration in `src/config/environment.ts`:
```typescript
export const config = {
  apiBaseUrl: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080',
  environment: process.env.NODE_ENV || 'development'
};
```

### Development Notes
- Application is fully functional and production-ready
- Responsive design works on mobile, tablet, and desktop
- All TypeScript interfaces defined in `src/types/api.ts`
- Comprehensive form validation in `src/utils/validation.ts`
- Toast notifications positioned fixed top-right with slide-in animation
- CORS configuration required on Spring Boot backend for `http://localhost:3000`