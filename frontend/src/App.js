/*import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Footer from './layout/Footer';
import NavBar from './layout/NavBar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import { isLoggedIn, login, logout } from './utils/Auth';
import OrderConfirmation from './pages/OrderConfirmation';
<Route path="/confirmation/:orderId" element={<OrderConfirmation />} />

function App() {
  const [searchText, setSearchText] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = isLoggedIn();
    if (loggedInUser) {
      setUser(loggedInUser);
    }
  }, []);

  const handleSearch = (searchQuery) => {
    setSearchText(searchQuery);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    login(userData);
  };

  const handleLogout = () => {
    setUser(null);
    logout();
  };

  return (
    <div className='App'>
      <BrowserRouter>
        <NavBar
          user={user}
          onSearch={handleSearch}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
        <Routes>
          <Route
            path='/'
            element={<Home searchText={searchText} user={user} />}
          />
          <Route path='/movie/:id' element={<MovieDetails />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;*/
// src/App.js
import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom'; // single import
import './App.css';
import Footer from './layout/Footer';
import NavBar from './layout/NavBar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import OrderConfirmation from './pages/OrderConfirmation';
import { isLoggedIn, login, logout } from './utils/Auth';

function App() {
  const [searchText, setSearchText] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = isLoggedIn();
    if (loggedInUser) setUser(loggedInUser);
  }, []);

  const handleSearch = (q) => setSearchText(q);
  const handleLogin = (userData) => { setUser(userData); login(userData); };
  const handleLogout = () => { setUser(null); logout(); };

  return (
    <div className="App">
      {/* NOTE: Do NOT wrap with <BrowserRouter> here if you already wrapped in index.js */}
      <NavBar
        user={user}
        onSearch={handleSearch}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <Routes>
        <Route path="/" element={<Home searchText={searchText} user={user} />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/confirmation/:orderId" element={<OrderConfirmation />} />
        <Route path="*" element={<div style={{padding:20}}>404 Not Found</div>} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;

