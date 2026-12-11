import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DB, cryptoId, hashPassword } from '../utils/storage';
import { getUserKey, seedUserData } from '../utils/userData';

const AuthContext = createContext(null);

function readCurrentUser() {
  const session = DB.get('sd_session', null);
  if (!session) return null;
  const users = DB.get('sd_users', []);
  return users.find((u) => u.id === session.userId) || null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readCurrentUser());
  const [avatarUrl, setAvatarUrl] = useState(() => {
    const u = readCurrentUser();
    return u ? DB.get(`sd_avatar_${u.id}`, null) : null;
  });

  useEffect(() => {
    if (user) {
      seedUserData(user.id);
      setAvatarUrl(DB.get(`sd_avatar_${user.id}`, null));
    } else {
      setAvatarUrl(null);
    }
  }, [user]);

  const signIn = useCallback((loggedInUser, remember = true) => {
    DB.set('sd_session', { userId: loggedInUser.id, remember });
    seedUserData(loggedInUser.id);
    setUser(loggedInUser);
  }, []);

  const signInDemo = useCallback(async () => {
    const users = DB.get('sd_users', []);
    let demo = users.find((u) => u.email.toLowerCase() === 'demo@studydeck.app');
    if (!demo) {
      const passwordHash = await hashPassword('demo1234');
      demo = {
        id: 'demo-student-01',
        name: 'Aditi Sharma',
        studentId: 'STU2026001',
        email: 'demo@studydeck.app',
        password: passwordHash,
        college: 'Punjab Institute of Technology',
        course: 'B.Tech CSE',
        semester: '4',
        avatarColor: '#2F3E9E',
      };
      users.push(demo);
      DB.set('sd_users', users);
    }
    seedUserData(demo.id);
    DB.set('sd_session', { userId: demo.id, remember: true });
    setUser(demo);
    return demo;
  }, []);

  const registerUser = useCallback(async (details) => {
    const users = DB.get('sd_users', []);
    const passwordHash = await hashPassword(details.password);
    const newUser = {
      id: cryptoId(),
      name: details.name.trim(),
      studentId: details.studentId.trim(),
      email: details.email.trim(),
      password: passwordHash,
      college: details.college.trim(),
      course: details.course,
      semester: details.semester,
      avatarColor: ['#2F3E9E', '#C1521A', '#1F7A52', '#5B3AA8'][Math.floor(Math.random() * 4)],
    };
    users.push(newUser);
    DB.set('sd_users', users);
    seedUserData(newUser.id);
    DB.set('sd_session', { userId: newUser.id, remember: true });
    setUser(newUser);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    DB.remove('sd_session');
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    (patch) => {
      if (!user) return null;
      const users = DB.get('sd_users', []);
      const updated = { ...user, ...patch };
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx !== -1) {
        users[idx] = updated;
        DB.set('sd_users', users);
      }
      setUser(updated);
      return updated;
    },
    [user]
  );

  const updateAvatar = useCallback(
    (dataUrl) => {
      if (!user) return;
      DB.set(`sd_avatar_${user.id}`, dataUrl);
      setAvatarUrl(dataUrl);
    },
    [user]
  );

  const refreshUser = useCallback(() => {
    const u = readCurrentUser();
    setUser(u);
    setAvatarUrl(u ? DB.get(`sd_avatar_${u.id}`, null) : null);
  }, []);

  const userKey = useCallback((base) => getUserKey(base, user?.id), [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        avatarUrl,
        signIn,
        signInDemo,
        registerUser,
        logout,
        updateProfile,
        updateAvatar,
        refreshUser,
        userKey,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
