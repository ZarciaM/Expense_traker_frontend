import React, { useRef, useState, useEffect } from 'react';
import { navbarStyles } from '../assets/dummyStyles';
import img1 from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, User, LogOut } from 'lucide-react';
import axios from 'axios';

const BASE_URL = `${import.meta.env.VITE_API_URL}/api`;

const Navbar = ({ user: propUser, onLogout }) => {
  const navigate = useNavigate();
  const menuRef = useRef();
  const [menuOpen, setMenuOpen] = useState(false);

  const [user, setUser] = useState(propUser || { name: "", email: "" });

  // Sync si propUser change depuis le parent
  useEffect(() => {
    if (propUser) setUser(propUser);
  }, [propUser]);

  // Fetch user si pas fourni par le parent
  useEffect(() => {
    if (propUser) return;

    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const response = await axios.get(`${BASE_URL}/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const userData = response.data.user || response.data;
        setUser(userData);
      } catch (err) {
        console.error("Failed to load the profile", err);
      }
    };

    fetchUserData();
  }, [propUser]);

  // Fermer le dropdown si clic en dehors
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleLogout = () => {
    setMenuOpen(false);
    onLogout?.();
    navigate("/login");
  };

  const initials = user?.name?.[0]?.toUpperCase() || "U";

  return (
    <header className={navbarStyles.header}>
      <div className={navbarStyles.container}>

        {/* Logo */}
        <div onClick={() => navigate("/")} className={navbarStyles.logoContainer}>
          <div className={navbarStyles.logoImage}>
            <img src={img1} alt="logo" className="w-full h-full object-cover" />
          </div>
          <span className={navbarStyles.logoText}>Smart Pocket</span>
        </div>

        {/* User menu */}
        {user && (
          <div className={navbarStyles.userContainer} ref={menuRef}>
            <button onClick={toggleMenu} className={navbarStyles.userButton}>
              <div className="relative">
                <div className={navbarStyles.userAvatar}>{initials}</div>
                <div className={navbarStyles.statusIndicator} />
              </div>
              <div className={navbarStyles.userTextContainer}>
                <p className={navbarStyles.userName}>{user.name || "User"}</p>
                <p className={navbarStyles.userEmail}>{user.email || "user@smartpocket.com"}</p>
              </div>
              <ChevronDown className={navbarStyles.chevronIcon(menuOpen)} />
            </button>

            {/* Dropdown */}
            {menuOpen && (
              <div className={navbarStyles.dropdownMenu}>

                {/* Header avec dégradé */}
                <div className={navbarStyles.dropdownHeader}>
                  <div className="flex items-center gap-3">
                    <div className={navbarStyles.dropdownAvatar}>{initials}</div>
                    <div>
                      <div className={navbarStyles.dropdownName}>
                        {user.name || "User"}
                      </div>
                      <div className={navbarStyles.dropdownEmail}>
                        {user.email || "user@smartpocket.com"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profil */}
                <div className={navbarStyles.menuItemContainer}>
                  <button
                    onClick={() => { setMenuOpen(false); navigate("/profile"); }}
                    className={navbarStyles.menuItem}
                  >
                    <User className="w-4 h-4 text-teal-500" />
                    <span>My Profile</span>
                  </button>
                </div>

                {/* Logout */}
                <div className={navbarStyles.menuItemBorder}>
                  <button onClick={handleLogout} className={navbarStyles.logoutButton}>
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>

              </div>
            )}
          </div>
        )}

      </div>
    </header>
  );
};

export default Navbar;