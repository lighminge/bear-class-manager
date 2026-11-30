import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  isAdminEmail,
  type User,
} from '../lib/firebase';

export type AuthStatus = 'loading' | 'unauthenticated' | 'unauthorized' | 'authorized';

interface AuthContextValue {
  user: User | null;
  authStatus: AuthStatus;
  isAdmin: boolean;
  authError: string | null;
  signingIn: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatus>('loading');
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setAuthError(null);

      if (!currentUser) {
        setUser(null);
        setIsAdmin(false);
        setAuthStatus('unauthenticated');
        return;
      }

      // 拒絕並登出舊版遺留的匿名登入工作階段
      if (currentUser.isAnonymous) {
        try {
          await signOut(auth);
        } catch {
          // ignore sign-out errors
        }
        setUser(null);
        setIsAdmin(false);
        setAuthStatus('unauthenticated');
        return;
      }

      const email = currentUser.email?.trim().toLowerCase() ?? '';
      if (!email || !currentUser.emailVerified) {
        setUser(currentUser);
        setIsAdmin(false);
        setAuthError('您的 Google 帳號尚未驗證電子郵件，無法進入系統。');
        setAuthStatus('unauthorized');
        return;
      }

      setUser(currentUser);

      // 最高管理員直接授權
      if (isAdminEmail(email)) {
        setIsAdmin(true);
        setAuthStatus('authorized');
        return;
      }

      // 一般教師須存在於管理員設定的授權白名單 bear_allowedUsers/{email}
      setAuthStatus('loading');
      try {
        const allowSnap = await getDoc(doc(db, 'bear_allowedUsers', email));
        if (allowSnap.exists()) {
          setIsAdmin(false);
          setAuthStatus('authorized');
        } else {
          setIsAdmin(false);
          setAuthStatus('unauthorized');
        }
      } catch (err) {
        console.error('Authorization check failed:', err);
        setIsAdmin(false);
        setAuthError('驗證授權名單時發生錯誤，請確認帳號是否已獲管理員授權或稍後再試。');
        setAuthStatus('unauthorized');
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError('已取消 Google 登入，請重新點擊登入按鈕。');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('瀏覽器封鎖了登入彈出視窗，請允許彈出視窗後再試。');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError('此網域尚未加入 Firebase Authentication 授權網域清單，請管理員至 Firebase Console 設定。');
      } else if (code === 'auth/operation-not-allowed') {
        setAuthError('尚未在 Firebase Console 啟用 Google 登入，請管理員先至 Authentication > Sign-in method 開啟 Google 登入。');
      } else {
        console.error('Google Sign-In error:', err);
        setAuthError('Google 登入失敗，請稍後再試或檢查網路連線。');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const logout = async () => {
    setAuthError(null);
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authStatus,
        isAdmin,
        authError,
        signingIn,
        signInWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
