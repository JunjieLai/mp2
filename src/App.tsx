import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ListView from './components/ListView';
import GalleryView from './components/GalleryView';
import DetailView from './components/DetailView';
import './App.css';

function App() {
  return (
    <BrowserRouter basename="/mp2">
      <div className="App">
        <header className="header">
          <div className="header-content">
            <h1 className="header-title">🎮 Pokémon Explorer</h1>
            <nav className="header-nav">
              <Link to="/" className="nav-link">
                📋 List View
              </Link>
              <Link to="/gallery" className="nav-link">
                🖼️ Gallery View
              </Link>
            </nav>
          </div>
        </header>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<ListView />} />
            <Route path="/gallery" element={<GalleryView />} />
            <Route path="/pokemon/:id" element={<DetailView />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
