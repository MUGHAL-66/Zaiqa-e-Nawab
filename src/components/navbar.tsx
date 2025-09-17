import { useState } from 'react';
import { Menu, X, User, LogOut, Settings, Calendar } from 'lucide-react';
import { Button } from './ui/button';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isAuthenticated: boolean;
  userEmail: string | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export function Navbar({ currentPage, onNavigate, isAuthenticated, userEmail, onOpenAuth, onLogout }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Menu', id: 'menu' },
    { name: 'Reserve', id: 'booking' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
    { name: 'Book a Table', id: 'book-table' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-black/30 via-[#4A148C]/20 to-black/30 backdrop-blur-2xl border-b border-[#B8860B]/30 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left Side - Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className="text-[#F8F8FF] tracking-wide hover:text-[#F7E7CE] transition-all duration-500 cursor-pointer transform hover:scale-105"
            >
              <h2 className="bg-gradient-to-r from-[#B8860B] to-[#FFBF00] bg-clip-text text-transparent">
                Zaiqa-e-<span className="text-[#F7E7CE]">Nawab</span>
              </h2>
            </button>
          </div>

          {/* Center - Desktop Navigation */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-4 py-2 transition-all duration-500 hover:scale-110 relative group rounded-full ${
                    currentPage === item.id
                      ? 'text-[#F7E7CE] bg-gradient-to-r from-[#B8860B]/20 to-[#FFBF00]/20 shadow-lg'
                      : 'text-[#F8F8FF] hover:text-[#F7E7CE] hover:bg-[#B8860B]/10'
                  }`}
                >
                  {item.name}
                  <span className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#B8860B] to-[#FFBF00] transition-transform duration-500 origin-center ${
                    currentPage === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Authentication */}
          <div className="hidden md:flex items-center">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="w-12 h-12 bg-gradient-to-br from-[#B8860B] to-[#FFBF00] rounded-full flex items-center justify-center text-[#0A0A0A] hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:scale-110 border-2 border-[#F7E7CE]/30"
                >
                  <User className="h-5 w-5" />
                </button>
                
                {/* Profile Dropdown */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 top-16 w-64 bg-gradient-to-br from-[#0A0A0A]/95 to-[#1C1C1C]/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-[#B8860B]/30 py-2">
                    <div className="px-4 py-3 border-b border-[#B8860B]/20">
                      <p className="text-[#E5E4E2]">Signed in as</p>
                      <p className="text-[#F7E7CE] truncate">{userEmail}</p>
                    </div>
                    <button
                      onClick={() => {
                        onNavigate('booking');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left text-[#F8F8FF] hover:bg-gradient-to-r hover:from-[#B8860B]/20 hover:to-[#FFBF00]/20 transition-all duration-300 flex items-center space-x-3"
                    >
                      <Calendar className="h-4 w-4 text-[#B8860B]" />
                      <span>My Reservations</span>
                    </button>
                    <button
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="w-full px-4 py-3 text-left text-[#F8F8FF] hover:bg-gradient-to-r hover:from-[#B8860B]/20 hover:to-[#FFBF00]/20 transition-all duration-300 flex items-center space-x-3"
                    >
                      <Settings className="h-4 w-4 text-[#B8860B]" />
                      <span>Settings</span>
                    </button>
                    <button
                      onClick={() => {
                        onLogout();
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left text-[#F8F8FF] hover:bg-gradient-to-r hover:from-[#DC143C]/20 hover:to-red-500/20 transition-all duration-300 flex items-center space-x-3 border-t border-[#B8860B]/20"
                    >
                      <LogOut className="h-4 w-4 text-[#DC143C]" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Button
                onClick={onOpenAuth}
                className="bg-gradient-to-r from-[#B8860B] to-[#FFBF00] text-[#0A0A0A] hover:from-[#FFBF00] hover:to-[#B8860B] rounded-full px-8 py-3 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl border border-[#F7E7CE]/20"
              >
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#F8F8FF] hover:text-[#F7E7CE] transition-colors duration-300"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-gradient-to-br from-[#0A0A0A]/95 to-[#1C1C1C]/95 backdrop-blur-xl border-t border-[#B8860B]/30">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block px-4 py-3 w-full text-left transition-all duration-300 rounded-xl ${
                  currentPage === item.id
                    ? 'text-[#F7E7CE] bg-gradient-to-r from-[#B8860B]/20 to-[#FFBF00]/20 shadow-md'
                    : 'text-[#F8F8FF] hover:text-[#F7E7CE] hover:bg-gradient-to-r hover:from-[#B8860B]/10 hover:to-[#FFBF00]/10'
                }`}
              >
                {item.name}
              </button>
            ))}
            
            {/* Mobile Auth */}
            <div className="pt-4 border-t border-[#B8860B]/20 mt-4">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="px-4 py-2">
                    <p className="text-[#E5E4E2]">Signed in as</p>
                    <p className="text-[#F7E7CE] truncate">{userEmail}</p>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full px-4 py-3 text-left text-[#F8F8FF] hover:bg-gradient-to-r hover:from-[#DC143C]/20 hover:to-red-500/20 transition-all duration-300 rounded-xl"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <Button
                  onClick={() => {
                    onOpenAuth();
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-[#B8860B] to-[#FFBF00] text-[#0A0A0A] hover:from-[#FFBF00] hover:to-[#B8860B] rounded-xl"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}