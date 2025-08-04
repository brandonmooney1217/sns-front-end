import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<'subscribe' | 'publish'>('subscribe');

  return (
    <div className="layout">
      <header className="layout-header">
        <div className="container">
          <h1 className="app-title">SNS Subscription Manager</h1>
          <p className="app-description">
            Manage email subscriptions and publish messages to SNS topics
          </p>
        </div>
      </header>

      <nav className="layout-nav" role="navigation" aria-label="Main navigation">
        <div className="container">
          <div className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'subscribe' ? 'active' : ''}`}
              onClick={() => setActiveTab('subscribe')}
              role="tab"
              aria-controls="subscribe-panel"
              aria-selected={activeTab === 'subscribe'}
              id="subscribe-tab"
            >
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"
                  fill="currentColor"
                />
              </svg>
              Subscribe
            </button>
            <button
              className={`nav-tab ${activeTab === 'publish' ? 'active' : ''}`}
              onClick={() => setActiveTab('publish')}
              role="tab"
              aria-controls="publish-panel"
              aria-selected={activeTab === 'publish'}
              id="publish-tab"
            >
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 12a2 2 0 100-4 2 2 0 000 4z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                  fill="currentColor"
                />
              </svg>
              Publish Message
            </button>
          </div>
        </div>
      </nav>

      <main className="layout-main" role="main">
        <div className="container">
          <div className="tab-content">
            <div
              id="subscribe-panel"
              className={`tab-panel ${activeTab === 'subscribe' ? 'active' : ''}`}
              role="tabpanel"
              aria-labelledby="subscribe-tab"
              hidden={activeTab !== 'subscribe'}
            >
              {React.Children.toArray(children)[0]}
            </div>
            <div
              id="publish-panel"
              className={`tab-panel ${activeTab === 'publish' ? 'active' : ''}`}
              role="tabpanel"
              aria-labelledby="publish-tab"
              hidden={activeTab !== 'publish'}
            >
              {React.Children.toArray(children)[1]}
            </div>
          </div>
        </div>
      </main>

      <footer className="layout-footer">
        <div className="container">
          <p className="footer-text">
            &copy; 2024 SNS Subscription Manager. Built with React and TypeScript.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;