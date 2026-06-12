import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';


export default function Navbar() {
  const { profile } = useApp();

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <span className="logo">🎮</span> GameHub
      </NavLink>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/deals">Browse</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        {profile?.avatar && (
          <img className="avatar" src={profile.avatar} alt={profile.name} />
        )}
      </div>
    </nav>
  );
}
