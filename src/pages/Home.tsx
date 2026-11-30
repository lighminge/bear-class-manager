import { Map, Calendar, BookOpen, Users, Target, UserCheck, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const modules = [
  {
    id: 'annual',
    title: '學校年度行事曆',
    desc: '設定學年度、學期與每週重點',
    icon: Map,
    chalkColor: 'text-yellow-200',
    borderHover: 'hover:border-yellow-300',
    magnetBg: 'from-red-400 to-red-700',
    tag: '學期規劃',
  },
  {
    id: 'schedule',
    title: '每週排程行事曆',
    desc: '每週每日紀錄、教師輪值表',
    icon: Calendar,
    chalkColor: 'text-sky-200',
    borderHover: 'hover:border-sky-300',
    magnetBg: 'from-sky-300 to-blue-600',
    tag: '教學日誌',
  },
  {
    id: 'books',
    title: '教室藏書管理',
    desc: '圖書資料、借閱紀錄、自動輪借',
    icon: BookOpen,
    chalkColor: 'text-pink-200',
    borderHover: 'hover:border-pink-300',
    magnetBg: 'from-pink-300 to-rose-600',
    tag: '繪本借閱',
  },
  {
    id: 'students',
    title: '學生資料管理',
    desc: '基本資料、聯絡人、過敏原紀錄',
    icon: Users,
    chalkColor: 'text-emerald-200',
    borderHover: 'hover:border-emerald-300',
    magnetBg: 'from-emerald-300 to-green-600',
    tag: '寶貝名冊',
  },
  {
    id: 'indicators',
    title: '幼兒園學習指標',
    desc: '六大領域學習指標查詢與檢索、教案撰寫輔助',
    icon: Target,
    chalkColor: 'text-orange-200',
    borderHover: 'hover:border-orange-300',
    magnetBg: 'from-amber-300 to-orange-600',
    tag: '課綱指標',
  },
  {
    id: 'teachers',
    title: '教師專區',
    desc: '教師資料管理、輪替與主教設定',
    icon: UserCheck,
    chalkColor: 'text-purple-200',
    borderHover: 'hover:border-purple-300',
    magnetBg: 'from-purple-300 to-violet-600',
    tag: '導師設定',
  },
];

export default function Home() {
  const navigate = useNavigate();

  const handleNav = (mod: typeof modules[0]) => {
    navigate(`/${mod.id}`);
  };

  return (
    <div className="max-w-7xl mx-auto mt-4 space-y-8">
      {/* 教室黑板歡迎小標語 */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center bg-black/20 border-2 border-dashed border-white/25 rounded-2xl py-3 px-6 max-w-2xl mx-auto shadow-inner">
        <Sparkles className="w-5 h-5 text-yellow-300 shrink-0" />
        <p className="text-base md:text-lg font-bold tracking-wider text-yellow-100/95 chalk-text">
          老師您好！歡迎來到小熊班教室黑板，請點選下方功能開始今日班務
        </p>
        <Sparkles className="w-5 h-5 text-yellow-300 shrink-0 hidden sm:block" />
      </div>

      {/* 磁鐵固定在黑板上的六大班務模組 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
        {modules.map((mod, index) => {
          const Icon = mod.icon;
          return (
            <motion.button
              type="button"
              key={mod.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -4 }}
              onClick={() => handleNav(mod)}
              className={`chalk-box flex flex-col items-center text-center cursor-pointer group hover:bg-[#2c5e42]/80 ${mod.borderHover} transition-all relative pt-8 pb-6 px-6`}
            >
              {/* 黑板小磁鐵固定點 */}
              <div
                className={`chalk-magnet bg-gradient-to-br ${mod.magnetBg} absolute -top-2.5 left-1/2 -translate-x-1/2 group-hover:scale-110 transition-transform`}
                aria-hidden="true"
              />

              {/* 右上角粉筆小標籤 */}
              <span className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-black/25 border border-white/20 text-white/80 tracking-wider">
                {mod.tag}
              </span>

              <motion.div
                className={`${mod.chalkColor} mb-4 p-3.5 rounded-2xl bg-black/20 border border-dashed border-white/25 shadow-inner`}
                whileHover={{ scale: 1.12, rotate: 5 }}
              >
                <Icon className="w-10 h-10" />
              </motion.div>

              <h2 className={`text-2xl font-black mb-2 tracking-wider chalk-text ${mod.chalkColor}`}>
                {mod.title}
              </h2>
              <p className="text-green-100/90 text-sm leading-relaxed">{mod.desc}</p>

              <div className="mt-auto pt-5 flex items-center gap-1.5 text-sm font-bold text-yellow-200/70 group-hover:text-yellow-200 transition-colors">
                <span>🐾</span>
                <span className="tracking-widest">點此進入</span>
              </div>

              {/* 淡粉筆背景浮水印 */}
              <div className="absolute -right-4 -bottom-4 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity pointer-events-none" aria-hidden="true">
                <Icon className="w-32 h-32" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
