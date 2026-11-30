import { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, Home as HomeIcon, LogOut, ShieldCheck } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin, logout } = useAuth();
  const today = new Date();
  
  const [temp, setTemp] = useState<string>('--');
  const [weatherCode, setWeatherCode] = useState<number>(0);
  
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=24.14&longitude=120.68&current_weather=true',
          { credentials: 'omit', referrerPolicy: 'no-referrer' }
        );
        const data = await res.json();
        if (data && data.current_weather) {
          setTemp(data.current_weather.temperature.toString());
          setWeatherCode(data.current_weather.weathercode);
        }
      } catch (err) {
        console.error("Fetch weather error", err);
      }
    };
    fetchWeather();
  }, []);

  const isHome = location.pathname === '/';

  const getWeatherDisplay = () => {
    if (weatherCode <= 3) return { icon: <Sun className="text-yellow-300 w-8 h-8 drop-shadow" />, text: '晴朗' };
    if (weatherCode <= 48) return { icon: <Cloud className="text-slate-200 w-8 h-8 drop-shadow" />, text: '多雲' };
    return { icon: <CloudRain className="text-sky-300 w-8 h-8 drop-shadow" />, text: '雨天' };
  };

  const weatherDisplay = getWeatherDisplay();

  return (
    <header className="mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center pb-5 gap-4">
        {/* 左側：黑板粉筆校名與班級標題 */}
        <div
          className="flex items-center gap-3.5 cursor-pointer group"
          onClick={() => navigate('/')}
        >
          <div className="w-14 h-14 rounded-2xl bg-black/25 border-2 border-dashed border-yellow-200/60 flex items-center justify-center shadow-inner group-hover:border-yellow-300 transition-colors">
            <span className="text-4xl group-hover:animate-bounce transition-transform">🐻</span>
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-widest text-yellow-100 group-hover:text-yellow-200 transition-colors chalk-text">
              小熊班 資訊系統
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs md:text-sm text-green-100/80 tracking-[0.2em] font-bold">
                教室小黑板・班務與教學管理
              </span>
            </div>
            {/* 粉筆手繪底線 */}
            <svg
              className="w-44 h-2.5 mt-1 text-yellow-300/75"
              viewBox="0 0 180 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 6 C 40 2, 90 9, 135 4 C 155 2, 168 6, 178 5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="6 4"
              />
            </svg>
          </div>
        </div>

        {/* 右側：使用者與導覽控制（在日期區塊左方） + 撕頁日曆與天氣 */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* 登入使用者狀態與操作按鈕（位於日期區塊左方） */}
          <div className="flex flex-col items-end gap-2">
            {user && (
              <div className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-xl border border-dashed border-white/35 text-xs shadow-inner">
                {isAdmin && (
                  <span className="inline-flex items-center gap-1 bg-yellow-400 text-stone-900 font-bold px-2 py-0.5 rounded-md shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    管理員
                  </span>
                )}
                <span className="text-yellow-100 font-bold max-w-[180px] truncate" title={user.email || ''}>
                  {user.displayName || user.email}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="ml-1 inline-flex items-center gap-1 bg-red-600/85 hover:bg-red-500 text-white font-bold px-2.5 py-1 rounded-md transition-colors cursor-pointer shadow-sm"
                  title="登出系統"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  登出
                </button>
              </div>
            )}

            {!isHome && (
              <button
                type="button"
                onClick={() => navigate('/')}
                className="chalk-btn bg-black/20 text-yellow-100"
              >
                <HomeIcon className="w-5 h-5" /> 回首頁
              </button>
            )}
          </div>

          {/* 教室撕頁日曆與即時天氣卡 */}
          <div className="relative flex items-center gap-4 bg-black/25 px-4 py-3 rounded-2xl border-2 border-dashed border-white/35 backdrop-blur-xs shadow-lg">
            {/* 上方小磁鐵裝飾 */}
            <div
              className="chalk-magnet bg-gradient-to-br from-yellow-300 to-amber-600 absolute -top-2.5 left-1/2 -translate-x-1/2"
              aria-hidden="true"
            />

            {/* 經典紅白撕頁日曆 */}
            <div className="relative flex flex-col items-center justify-center border-2 border-white/90 rounded-lg bg-red-900 overflow-hidden shadow-md w-16 h-20">
              {/* 金屬吊環 */}
              <div className="absolute top-0.5 inset-x-0 flex justify-around px-3 pointer-events-none" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-200 border border-red-950" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-200 border border-red-950" />
              </div>
              <div className="bg-red-600 w-full text-center text-[11px] pt-1.5 pb-0.5 text-white font-bold border-b border-white/80">
                {today.getMonth() + 1}月
              </div>
              <div className="bg-[#fffdf7] w-full flex-1 flex items-center justify-center text-red-900 font-black text-2xl">
                {today.getDate().toString().padStart(2, '0')}
              </div>
              <div className="bg-red-800 w-full text-center text-[10px] py-0.5 text-yellow-100 font-bold border-t border-white/80">
                星期{['日', '一', '二', '三', '四', '五', '六'][today.getDay()]}
              </div>
            </div>

            {/* 天氣小粉筆格 */}
            <div className="flex flex-col items-center justify-center text-center w-16" title="臺中市即時天氣">
              <div className="text-3xl flex justify-center">
                {weatherDisplay.icon}
              </div>
              <span className="text-sm mt-1 font-bold text-white">{temp}°C</span>
              <span className="text-sm text-yellow-200 font-bold tracking-widest mt-0.5">{weatherDisplay.text}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 手繪粉筆虛線分隔線 */}
      <hr className="chalk-divider" />
    </header>
  );
}
