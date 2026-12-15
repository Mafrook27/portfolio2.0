/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import Clarity from '@microsoft/clarity';

const clarityProjectId = (import.meta as any).env?.VITE_CLARITY_PROJECT_ID as string | undefined;
if (clarityProjectId && (import.meta as any).env?.PROD) {
  Clarity.init(clarityProjectId);
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);