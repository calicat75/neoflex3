import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LoanPage } from './pages/LoanPage';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/loan" replace />} />
        <Route path="/loan" element={<LoanPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
