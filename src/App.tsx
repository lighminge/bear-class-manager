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

function ChalkTray() {
  return (
    <div className="mt-10 relative select-none" aria-hidden="true">
      {/* 放在黑板板溝上的板擦與彩色粉筆 */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-end justify-between pointer-events-none">
        {/* 左側：彩色粉筆群 */}
        <div className="flex items-end gap-2 translate-y-[2px]">
          <div className="w-12 h-2.5 rounded-sm bg-[#f7f6ee] shadow-md -rotate-2 border-b border-stone-300" />
          <div className="w-10 h-2.5 rounded-sm bg-[#fde68a] shadow-md rotate-1 border-b border-amber-300" />
          <div className="w-8 h-2.5 rounded-sm bg-[#fbcfe8] shadow-md -rotate-1 border-b border-pink-300 hidden sm:block" />
          <div className="w-9 h-2.5 rounded-sm bg-[#bae6fd] shadow-md rotate-2 border-b border-sky-300 hidden sm:block" />
        </div>

        {/* 右側：經典木頭黑板擦與白粉筆 */}
        <div className="flex items-end gap-4 translate-y-[2px]">
          <div className="w-11 h-2.5 rounded-sm bg-[#f7f6ee] shadow-md rotate-1 border-b border-stone-300 hidden sm:block" />
          <div className="flex flex-col items-center drop-shadow-md">
            {/* 木頭握把 */}
            <div className="w-20 h-3.5 rounded-t-md bg-gradient-to-b from-[#c89159] to-[#8c5a2b] border border-[#5c3718]" />
            {/* 黑色毛氈擦面 + 微量粉筆灰 */}
            <div className="w-20 h-2.5 bg-gradient-to-r from-[#2c2c2c] via-[#4a4a4a] to-[#262626] rounded-b-sm border-x border-b border-black/60" />
          </div>
        </div>
      </div>

      {/* 木質黑板板溝本體 */}
      <div className="chalk-tray rounded-b-[4px]" />
    </div>
  );
}

function AppContent() {
  const { authStatus } = useAuth();

  if (authStatus === 'loading') {
    return (
      <div className="chalkboard-frame-outer">
        <div className="chalkboard-shell items-center justify-center p-6 text-center">
          <div className="chalk-box px-10 py-8 flex flex-col items-center gap-4">
            <div className="animate-bounce text-6xl">🐻</div>
            <div className="text-2xl font-bold chalk-text tracking-widest text-yellow-200">
              小熊班黑板準備中...
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (authStatus !== 'authorized') {
    return <LoginScreen />;
  }

  return (
    <HashRouter>
      <div className="chalkboard-frame-outer">
        <div className="chalkboard-shell">
          <div className="p-4 md:p-8 flex flex-col flex-grow">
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
          <ChalkTray />
        </div>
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
