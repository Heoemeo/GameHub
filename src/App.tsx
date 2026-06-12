import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Deals from './pages/Deals';
import GameDetail from './pages/GameDetail';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/game/:id" element={<GameDetail />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route
          path="*"
          element={<div className="container empty">Page not found.</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
