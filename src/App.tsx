import React from 'react';
import './App.css';
import Layout from './components/Layout';
import SubscriptionForm from './components/SubscriptionForm';
import PublishMessageForm from './components/PublishMessageForm';
import NotificationToast from './components/NotificationToast';
import { useNotification } from './hooks/useNotification';

function App() {
  const { notifications, removeNotification, showSuccess, showError } = useNotification();

  return (
    <div className="App">
      <Layout>
        <SubscriptionForm onSuccess={showSuccess} onError={showError} />
        <PublishMessageForm onSuccess={showSuccess} onError={showError} />
      </Layout>
      <NotificationToast 
        notifications={notifications} 
        onRemove={removeNotification} 
      />
    </div>
  );
}

export default App;
