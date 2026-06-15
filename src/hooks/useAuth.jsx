import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const DEMO_USERS = {
  'admin@inventory.com': { password: 'admin123', role: 'admin', name: 'Alex Mercer', avatar: 'AM' },
  'user@inventory.com': { password: 'user123', role: 'user', name: 'Jordan Lee', avatar: 'JL' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const found = DEMO_USERS[email];
    if (found && found.password === password) {
      const userData = { email, role: found.role, name: found.name, avatar: found.avatar };
      setUser(userData);
      return { success: true, user: userData };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
