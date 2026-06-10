import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('weatherAppUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('weatherAppUsers')) || [];
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser;
      localStorage.setItem('weatherAppUser', JSON.stringify(userWithoutPassword));
      setUser(userWithoutPassword);
      return { success: true };
    }
    return { success: false, error: 'Неверный email или пароль' };
  };

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('weatherAppUsers')) || [];
    const userExists = users.find(u => u.email === email);
    if (userExists) {
      return { success: false, error: 'Пользователь с таким email уже существует' };
    }
    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    localStorage.setItem('weatherAppUsers', JSON.stringify(users));
    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem('weatherAppUser', JSON.stringify(userWithoutPassword));
    setUser(userWithoutPassword);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('weatherAppUser');
    setUser(null);
  };

  return { user, login, register, logout };
};