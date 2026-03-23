import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ user, onLogout, showAdminControls }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Marketplace', route: '/marketplace' },
    { label: 'News', route: '/news' },
    { label: 'Chat', route: '/chat' },
    { label: 'Payments', route: '/payment' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-tight text-white">Softcode Hub+</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.route}
                to={link.route}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-[#5E6AD2]' : 'text-gray-300 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {showAdminControls && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-[#5E6AD2]' : 'text-gray-300 hover:text-white'
                  }`
                }
              >
                Admin
              </NavLink>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="hidden md:flex items-center space-x-2">
                  <img
                    src={user.avatar || 'https://placehold.co/32x32/e2e8f0/64748b?text=U'}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/32x32/e2e8f0/64748b?text=U';
                    }}
                  />
                  <span className="text-sm text-white">{user.name}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-[#5E6AD2]/20 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 active:scale-95 transition-all duration-300"
                >
                  <Icon name="LogOut" size={16} />
                  <span className="hidden md:inline text-sm">Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 rounded-2xl bg-[#5E6AD2] text-white hover:bg-[#5E6AD2]/80 active:scale-95 transition-all duration-300"
              >
                Sign In
              </Link>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-2xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors duration-300"
            >
              <Icon name={mobileOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.route}
                  to={link.route}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-medium transition-colors duration-300 ${
                      isActive ? 'text-[#5E6AD2]' : 'text-gray-300 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              {showAdminControls && (
                <NavLink
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-medium transition-colors duration-300 ${
                      isActive ? 'text-[#5E6AD2]' : 'text-gray-300 hover:text-white'
                    }`
                  }
                >
                  Admin
                </NavLink>
              )}
              {user && (
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-3 mb-4">
                    <img
                      src={user.avatar || 'https://placehold.co/32x32/e2e8f0/64748b?text=U'}
                      alt="Avatar"
                      className="w-8 h-8 rounded-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/32x32/e2e8f0/64748b?text=U';
                      }}
                    />
                    <span className="text-sm text-white">{user.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileOpen(false);
                    }}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-2xl bg-[#5E6AD2]/20 text-[#5E6AD2] hover:bg-[#5E6AD2]/30 active:scale-95 transition-all duration-300"
                  >
                    <Icon name="LogOut" size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}