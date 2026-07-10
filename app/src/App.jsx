import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPortfolio from './components/MainPortfolio';
import Admin from './components/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPortfolio />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
