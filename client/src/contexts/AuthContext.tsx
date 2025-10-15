import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  name: string;
  email: string;
  age: number;
  weight: number;
  height: number;
  gender: "male" | "female" | "other";
  currentWeight?: number;
  goalType?: "weight_loss" | "weight_gain" | "stay_healthy";
  dietType?: "veg" | "non_veg" | "vegan";
  totalDays?: number;
  daysRemaining?: number;
  dailyCalorieTarget?: number;
  currentCalories?: number;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (userData: User) => void;
  logout: () => void;
  updateUser: (userData: User) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('calorieFitUser');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      // Migrate legacy users with default values
      const migratedUser: User = {
        name: parsedUser.name || 'User',
        email: parsedUser.email,
        age: parsedUser.age || 25,
        weight: parsedUser.weight || 70,
        height: parsedUser.height || 170,
        gender: parsedUser.gender || 'other',
        goalType: parsedUser.goalType || 'weight_loss',
        dietType: parsedUser.dietType || 'non_veg',
        totalDays: parsedUser.totalDays || 30,
        daysRemaining: parsedUser.daysRemaining || 30,
        dailyCalorieTarget: parsedUser.dailyCalorieTarget || 2000,
        currentCalories: parsedUser.currentCalories || 1450,
      };
      setUser(migratedUser);
      // Update localStorage with migrated data
      localStorage.setItem('calorieFitUser', JSON.stringify(migratedUser));
    }
  }, []);

  const login = (email: string, password: string) => {
    // In a real app, this would validate credentials and fetch user data
    const storedUser = localStorage.getItem('calorieFitUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  };

  const signup = (userData: User) => {
    setUser(userData);
    localStorage.setItem('calorieFitUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('calorieFitUser');
  };

  const updateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('calorieFitUser', JSON.stringify(userData));
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
