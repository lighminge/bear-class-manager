import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import LoginScreen from './components/LoginScreen';
import Home from './pages/Home';
import StudentsManagement from './pages/StudentsManagement';
import BooksManagement from './pages/BooksManagement';
import AnnualCalendar from './pages/AnnualCalendar';
import Indicators from './pages/Indicators';
import WeeklySchedule from './pages/WeeklySchedule';
import TeachersManagement from './pages/TeachersManagement';

function AppContent() {
  const { authStatus } = useAuth();

  if (authStatus === 'loading') {
    return (
      <div className="fixed inset-0 bg-[#2b5b3f] z-50 flex items-center justify-center flex-col gap-4 text-center">
        <div className="animate-bounce mb-2 text-6xl">🐻</div>
        <div className="text-2xl font-bold">系統載入中...</div>
      </div>
    );
  }

  if (authStatus !== 'authorized') {
    return <LoginScreen />;
  }

  return (
    <HashRouter>
      <div className="p-4 md:p-8 flex flex-col min-h-screen">
        <Header />
        <Sidebar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/annual" element={<AnnualCalendar />} />
            <Route path="/schedule" element={<WeeklySchedule />} />
            <Route path="/indicators" element={<Indicators />} />
            <Route path="/students" element={<StudentsManagement />} />
            <Route path="/books" element={<BooksManagement />} />
            <Route path="/teachers" element={<TeachersManagement />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
