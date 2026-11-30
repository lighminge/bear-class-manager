import { useState } from 'react';
import { Users, UserCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Attendance from './Attendance';
import TeacherLeaves from './TeacherLeaves';

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState<'none' | 'attendance' | 'leaves'>('none');

  return (
    <>
      {/* 左側木框掛牌懸浮工具按鈕 */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-40">
        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'attendance' ? 'none' : 'attendance')}
          className={`flex flex-col items-center justify-center p-2.5 py-4 gap-3 rounded-r-2xl border-y-2 border-r-2 shadow-xl transition-all cursor-pointer ${
            activeTab === 'attendance'
              ? 'bg-gradient-to-b from-amber-500 to-amber-700 border-yellow-200 text-white translate-x-0.5'
              : 'bg-gradient-to-b from-[#8c5a2b] to-[#5c3718] border-[#d29b62]/80 text-yellow-100 hover:from-[#a46b35] hover:to-[#6d421d]'
          }`}
          title="點名簿"
        >
          <Users className="w-5 h-5" />
          <span
            className="font-bold tracking-[0.2em] hidden sm:inline text-sm"
            style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}
          >
            點名簿
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'leaves' ? 'none' : 'leaves')}
          className={`flex flex-col items-center justify-center p-2.5 py-4 gap-3 rounded-r-2xl border-y-2 border-r-2 shadow-xl transition-all cursor-pointer ${
            activeTab === 'leaves'
              ? 'bg-gradient-to-b from-amber-500 to-amber-700 border-yellow-200 text-white translate-x-0.5'
              : 'bg-gradient-to-b from-[#8c5a2b] to-[#5c3718] border-[#d29b62]/80 text-yellow-100 hover:from-[#a46b35] hover:to-[#6d421d]'
          }`}
          title="老師請假"
        >
          <UserCheck className="w-5 h-5" />
          <span
            className="font-bold tracking-[0.2em] hidden sm:inline text-sm"
            style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}
          >
            老師請假
          </span>
        </button>
      </div>

      {/* 抽屜 (Drawer) */}
      <AnimatePresence>
        {activeTab !== 'none' && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveTab('none')}
              className="fixed inset-0 bg-black/45 z-40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-80 md:w-96 shadow-2xl z-50 border-r-4 border-[#8c5a2b]"
            >
              <button
                type="button"
                onClick={() => setActiveTab('none')}
                className="absolute top-4 right-4 z-50 text-white/70 hover:text-yellow-200 bg-black/35 rounded-full p-1 transition-colors cursor-pointer"
                aria-label="關閉側邊欄"
              >
                <X className="w-6 h-6" />
              </button>

              {activeTab === 'attendance' && <Attendance />}
              {activeTab === 'leaves' && <TeacherLeaves />}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
