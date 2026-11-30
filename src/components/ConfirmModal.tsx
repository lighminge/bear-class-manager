import { motion, AnimatePresence } from 'framer-motion';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  type?: 'confirm' | 'alert';
}

export default function ConfirmModal({ 
  isOpen, title, message, onConfirm, onCancel, confirmText = '確定', cancelText = '取消', type = 'confirm'
}: ConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[1000] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCancel}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative z-10 max-w-sm w-full p-2 rounded-2xl bg-gradient-to-br from-[#b9824a] via-[#8c5a2b] to-[#5c3718] shadow-2xl"
          >
            <div className="chalk-box bg-[#214934] p-6 border-yellow-300/80 relative">
              <div
                className="chalk-magnet bg-gradient-to-br from-yellow-300 to-amber-600 absolute -top-2.5 left-1/2 -translate-x-1/2"
                aria-hidden="true"
              />
              <h3 className="text-xl font-bold text-yellow-300 mb-3 chalk-text">{title}</h3>
              <p className="text-white/95 mb-6 whitespace-pre-wrap leading-relaxed">{message}</p>
              <div className="flex justify-end gap-3">
                {type === 'confirm' && (
                  <button type="button" onClick={onCancel} className="chalk-btn bg-black/25 hover:bg-black/45 text-white/85">
                    {cancelText}
                  </button>
                )}
                <button type="button" onClick={onConfirm} className="chalk-btn bg-yellow-600/85 hover:bg-yellow-500 font-bold border-yellow-300 shadow-lg px-6">
                  {type === 'alert' ? '了解' : confirmText}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
