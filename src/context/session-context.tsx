import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { currentUser } from '@/mocks/users';

const HAS_ONBOARDED_KEY = 'jeep.hasOnboarded';
const IS_AUTHED_KEY = 'jeep.isAuthed';

export type SessionStatus = 'loading' | 'guest' | 'authed';

type SessionContextValue = {
  status: SessionStatus;
  hasOnboarded: boolean;
  user: typeof currentUser | null;
  completeOnboarding: () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionContextValue | null>(null);

/** Mock network delay so auth screens can show real loading states. */
function fakeDelay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<SessionStatus>('loading');
  const [hasOnboarded, setHasOnboarded] = useState(false);

  useEffect(() => {
    (async () => {
      const [[, onboarded], [, authed]] = await AsyncStorage.multiGet([
        HAS_ONBOARDED_KEY,
        IS_AUTHED_KEY,
      ]);
      setHasOnboarded(onboarded === 'true');
      setStatus(authed === 'true' ? 'authed' : 'guest');
    })();
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      status,
      hasOnboarded,
      user: status === 'authed' ? currentUser : null,
      completeOnboarding: () => {
        setHasOnboarded(true);
        AsyncStorage.setItem(HAS_ONBOARDED_KEY, 'true');
      },
      signIn: async () => {
        await fakeDelay();
        await AsyncStorage.setItem(IS_AUTHED_KEY, 'true');
        setStatus('authed');
      },
      signUp: async () => {
        await fakeDelay();
        await AsyncStorage.multiSet([
          [HAS_ONBOARDED_KEY, 'true'],
          [IS_AUTHED_KEY, 'true'],
        ]);
        setHasOnboarded(true);
        setStatus('authed');
      },
      signInWithGoogle: async () => {
        await fakeDelay(400);
        await AsyncStorage.setItem(IS_AUTHED_KEY, 'true');
        setStatus('authed');
      },
      signInWithApple: async () => {
        await fakeDelay(400);
        await AsyncStorage.setItem(IS_AUTHED_KEY, 'true');
        setStatus('authed');
      },
      signOut: async () => {
        await AsyncStorage.setItem(IS_AUTHED_KEY, 'false');
        setStatus('guest');
      },
    }),
    [status, hasOnboarded],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error('useSession must be used within a SessionProvider');
  return context;
}
