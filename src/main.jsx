// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import HomePage from './routes/homePage/homePage.jsx';
import ConstellationPage from './routes/constellationPage/constellationPage.jsx';
import './index.css';
import StartPage from './routes/startPage/startPage.jsx';
import LoadingPage from './routes/loadingPage/loadingPage.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/loading" element={<LoadingPage />} />
        <Route path="/start" element={<StartPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/home/constellationPage/:constellationKey" element={<ConstellationPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
