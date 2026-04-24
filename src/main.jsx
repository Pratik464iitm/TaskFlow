// main.jsx — This is the entry point of our React app
// It grabs the <div id="root"> from index.html and renders our App inside it

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'   // global base styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
