import { useState, useEffect } from 'react'
import { User } from 'firebase/auth'
import './App.css'
import DashboardLayout from './app/dashboard/layout'
import DashboardPage from './app/dashboard/page'
import MessagesPage from './app/messages/page'
import ConnectionsPage from './app/connections/page'
import ContactsPage from './app/contacts/page'
import LoginPage from './app/login/page'
import RegisterPage from './app/register/page'
import { subscribeToAuthChanges } from './services/auth-service'

export type Page = 'dashboard' | 'messages' | 'connections' | 'contacts' | 'login' | 'register';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((u) => {
      setUser(u);
      setLoading(false);
      if (!u) {
        if (currentPage !== 'register') {
          setCurrentPage('login');
        }
      } else if (currentPage === 'login' || currentPage === 'register') {
        setCurrentPage('dashboard');
      }
    });
    return () => unsubscribe();
  }, [currentPage]);

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--neutral)' }}>
        <div style={{ fontWeight: 600, color: 'var(--primary)' }}>Nexus Core Carregando...</div>
      </div>
    );
  }

  if (!user) {
    if (currentPage === 'register') {
      return <RegisterPage onSuccess={() => setCurrentPage('dashboard')} onNavigateToLogin={() => setCurrentPage('login')} />;
    }
    return <LoginPage onSuccess={() => setCurrentPage('dashboard')} onNavigateToRegister={() => setCurrentPage('register')} />;
  }

  return (
    <DashboardLayout>
      {currentPage === 'dashboard' && <DashboardPage onNavigate={setCurrentPage} />}
      {currentPage === 'messages' && <MessagesPage onNavigate={setCurrentPage} />}
      {currentPage === 'connections' && <ConnectionsPage onNavigate={setCurrentPage} />}
      {currentPage === 'contacts' && <ContactsPage onNavigate={setCurrentPage} />}
    </DashboardLayout>
  )
}

export default App
