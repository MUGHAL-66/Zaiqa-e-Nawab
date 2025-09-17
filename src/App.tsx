import { useState, useEffect } from 'react';
import { Navbar } from './components/navbar';
import { Footer } from './components/footer';
import { HomePage } from './components/home-page';
import { MenuPage } from './components/menu-page';
import { BookingPage } from './components/booking-page';
import { BookTablePage } from './components/book-table-page';
import { AboutPage } from './components/about-page';
import { ContactPage } from './components/contact-page';
import { AuthModal } from './components/auth-modal';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Check for existing authentication on app load
  useEffect(() => {
    const savedAuth = localStorage.getItem('zaiqa_auth');
    if (savedAuth) {
      const authData = JSON.parse(savedAuth);
      setIsAuthenticated(true);
      setUserEmail(authData.email);
    }
  }, []);

  // Smooth scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleLogin = (email: string, password: string) => {
    // In a real app, you would validate credentials with your backend
    console.log('Login attempt:', { email, password });
    
    // Mock authentication - in production, this would be handled by your auth service
    setIsAuthenticated(true);
    setUserEmail(email);
    localStorage.setItem('zaiqa_auth', JSON.stringify({ email, timestamp: Date.now() }));
    setIsAuthModalOpen(false);
  };

  const handleSignup = (name: string, email: string, phone: string, password: string) => {
    // In a real app, you would create the account with your backend
    console.log('Signup attempt:', { name, email, phone, password });
    
    // Mock authentication - in production, this would be handled by your auth service
    setIsAuthenticated(true);
    setUserEmail(email);
    localStorage.setItem('zaiqa_auth', JSON.stringify({ email, name, phone, timestamp: Date.now() }));
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail(null);
    localStorage.removeItem('zaiqa_auth');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'menu':
        return <MenuPage onNavigate={handleNavigate} />;
      case 'booking':
        return <BookingPage onNavigate={handleNavigate} />;
      case 'book-table':
        return <BookTablePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4A148C] via-[#800020] to-[#0A0A0A]">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        isAuthenticated={isAuthenticated}
        userEmail={userEmail}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />
      
      <main className="relative">
        {renderCurrentPage()}
      </main>
      
      <Footer />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />
    </div>
  );
}