
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import RSVPAdmin from './components/RSVPAdmin';

const RouterRoot: React.FC = () => {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (hash === '#/admin') {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4">
        <RSVPAdmin isOpen={true} onClose={() => { window.location.hash = ''; }} />
      </div>
    );
  }

  return <App />;
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <RouterRoot />
  </React.StrictMode>
);
