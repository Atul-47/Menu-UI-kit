import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HubHome from './pages/HubHome.jsx';
import LeatherBookMenu from './menus/LeatherBook/index.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HubHome />} />
      <Route path="/leather-book" element={<LeatherBookMenu />} />
      {/* v1/v2 MODULAR ROUTES PLUG IN HERE */}
    </Routes>
  );
}
