import React from "react";
import Home from './pages/Home/Home';
import Characters from './pages/Characters/Characters';
import Books from "./pages/Books/Books";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Spells from "./pages/Spells/Spells";


const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/books" element={<Books />} />
        <Route path="/spells" element={<Spells />} />


      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
