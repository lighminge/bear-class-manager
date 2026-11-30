import { ShieldCheck, ShieldAlert, LogOut, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginScreen() {
  const { user, authStatus, authError, signingIn, signInWithGoogle, logout } = useAuth();

  return (
    <div className="chalkboard-frame-outer">
      <div className="chalkboard-shell items-center justify-center p-4">
        <div className="max-w-md w-full my-auto">
          {/* 迷你木框小黑板登入卡 */}
          <div className="p-2.5 rounded-2xl bg-gradient-to-br from-[#b9824a] via-[#8c5a2b] to-[#5c3718] shadow-2xl">
            <div className="relative rounded-xl bg-[#214934] border-2 border-[#462910] p-7 md:p-8 text-center space-y-6 shadow-inner">
              {/* 上方紅磁鐵裝飾 */}
              <div
                className="chalk-magnet bg-gradient-to-br from-red-400 to-red-700 absolute -top-2.5 left-1/2 -translate-x-1/2"
                aria-hidden="true"
              />

              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 rounded-full bg-black/25 border-2 border-dashed border-yellow-200/60 flex items-center justify-center text-5xl shadow-inner mb-1">
                  🐻
                </div>
                <h1 className="text-3xl font-black tracking-widest text-yellow-200 chalk-text">
                  小熊班 資訊系統
                </h1>
                <p className="text-sm text-green-100/85 tracking-widest font-bold">
                  幼稚園班務與教學管理黑板
                </p>
                <hr className="chalk-divider w-40 mt-2" />
              </div>

              {authStatus === 'unauthorized' ? (
                <div className="space-y-4">
                  <div className="bg-red-950/60 border-2 border-dashed border-red-300/75 rounded-xl p-4 text-left space-y-2">
                    <div className="flex items-center gap-2 text-red-200 font-bold text-lg">
                      <ShieldAlert className="w-6 h-6 shrink-0" />
                      <span>帳號尚未取得系統授權</span>
                    </div>
                    <p className="text-sm text-white/90 leading-relaxed">
                      目前登入帳號：
                      <span className="font-bold text-yellow-200 break-all">
                        {user?.email || '未知帳號'}
                      </span>
                    </p>
                    <p className="text-sm text-white/80 leading-relaxed">
                      為保護學生與教師個人資料，本系統僅限授權教師存取。請聯絡系統管理員將您的 Google 信箱加入授權名單。
                    </p>
                    {authError && (
                      <p className="text-xs text-red-200 bg-black/25 p-2 rounded mt-2">
                        {authError}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={logout}
                    className="chalk-btn w-full justify-center bg-yellow-600/85 hover:bg-yellow-500 text-white py-3 text-base shadow-lg"
                  >
                    <LogOut className="w-5 h-5" />
                    登出並切換其他 Google 帳號
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="bg-black/25 border border-dashed border-white/30 rounded-xl p-4 text-sm text-green-100/90 flex items-start gap-3 text-left">
                    <ShieldCheck className="w-6 h-6 text-yellow-300 shrink-0 mt-0.5" />
                    <span>
                      為保護幼童與教師個人隱私資料，請使用經授權的 <strong className="text-yellow-200">Google 帳號</strong> 登入後再操作系統。
                    </span>
                  </div>

                  {authError && (
                    <div
                      role="alert"
                      className="bg-red-950/60 border border-red-400 rounded-lg p-3 text-sm text-red-100 text-left"
                    >
                      {authError}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={signInWithGoogle}
                    disabled={signingIn}
                    className="w-full flex items-center justify-center gap-3 bg-[#fffdf7] hover:bg-yellow-50 disabled:opacity-60 text-stone-800 font-bold py-3.5 px-6 rounded-xl shadow-lg border-2 border-yellow-200/80 transition-all hover:-translate-y-0.5 cursor-pointer text-base"
                  >
                    {signingIn ? (
                      <Loader2 className="w-5 h-5 animate-spin text-stone-600" />
                    ) : (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                        />
                      </svg>
                    )}
                    <span>{signingIn ? '正在連線至 Google...' : '使用 Google 帳號登入'}</span>
                  </button>
                </div>
              )}

              {/* 登入黑板下方迷你粉筆裝飾 */}
              <div className="pt-2 flex items-end justify-center gap-3 opacity-90" aria-hidden="true">
                <div className="w-10 h-2 rounded-sm bg-[#f7f6ee] -rotate-2 shadow" />
                <div className="w-8 h-2 rounded-sm bg-[#fde68a] rotate-1 shadow" />
                <div className="w-7 h-2 rounded-sm bg-[#fbcfe8] -rotate-1 shadow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
