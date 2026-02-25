// Zustand versiyasi - main.jsx
// Redux dan asosiy farqi: Provider kerak emas!
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Zustand da faqat App ni render qilamiz
// Redux da <Provider store={store}> o'rash kerak edi
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
