import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import JDAnalyzerPage from './app/projects/jd-analyzer/page'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/projects/jd-analyzer" element={<JDAnalyzerPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
