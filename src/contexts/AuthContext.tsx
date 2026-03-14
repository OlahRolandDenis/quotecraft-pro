// src/contexts/AuthContext.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User, UserCredential,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, updateProfile, onAuthStateChanged,
  sendEmailVerification, reload,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<UserCredential>;
  signup: (email: string, password: string, displayName: string) => Promise<UserCredential>;
  logout: () => Promise<void>;
  resendVerification: () => Promise<void>;
  reloadUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

// ─── IMPORTANT ────────────────────────────────────────────────────────────────
// handleCodeInApp: true → link-ul din email duce pe DOMENIUL TĂU (/auth/action)
// nu pe firebaseapp.com (care dă 400 + arată urât).
//
// ⚠️  Trebuie să adaugi domeniul tău în Firebase Console:
//   Authentication → Settings → Authorized domains → Add domain
//   Ex: quote-craft-pro.vercel.app  sau  offercraft.ro
// ─────────────────────────────────────────────────────────────────────────────
const getActionCodeSettings = () => ({
  url: `${window.location.origin}/auth/action`,
  handleCodeInApp: true,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  const login = (email: string, password: string) =>
    signInWithEmailAndPassword(auth, email, password);

  const signup = async (email: string, password: string, displayName: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName });
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid,
      email: cred.user.email,
      displayName,
      createdAt: new Date().toISOString(),
      hasCompletedOnboarding: false,
      plan: 'free',
      subscriptionStatus: 'active',
      offersUsed: 0,
      offersLimit: 3,
    });
    // Trimite email de verificare cu link spre domeniul tău
    await sendEmailVerification(cred.user, getActionCodeSettings());
    return cred;
  };

  const logout = () => signOut(auth);

  const resendVerification = async () => {
    if (auth.currentUser)
      await sendEmailVerification(auth.currentUser, getActionCodeSettings());
  };

  const reloadUser = async () => {
    if (auth.currentUser) {
      await reload(auth.currentUser);
      // Forțăm re-render cu referință nouă
      setUser({ ...auth.currentUser } as User);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, resendVerification, reloadUser }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}