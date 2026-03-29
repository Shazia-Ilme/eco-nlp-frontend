import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  country: string;
  city: string;
  role: string;
  farmSize?: number;
  farmUnit?: string;
  soilType?: string;
  preferredCrops?: string[];
  weather?: {
    condition: string;
    temperature: number;
    humidity: number;
    wind: number;
    description: string;
  };
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: any) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login - replace with actual API call
    const mockUser: User = {
      id: '1',
      username: email.split('@')[0],
      email,
      country: 'India',
      city: 'Mumbai',
      role: 'Farmer',
      weather: {
        condition: 'Sunny',
        temperature: 28,
        humidity: 65,
        wind: 12,
        description: 'Clear sky'
      }
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const signup = async (userData: any) => {
    // Fetch weather data based on city
    const weather = await fetchWeather(userData.city, userData.country);
    
    const newUser: User = {
      id: Date.now().toString(),
      ...userData,
      weather
    };
    
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateUser, isLoading }}>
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

// Fetch weather from OpenWeather API
const fetchWeather = async (city: string, country: string) => {
  try {
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY || 'demo';
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&units=metric&appid=${apiKey}`
    );
    
    if (!response.ok) {
      throw new Error('Weather fetch failed');
    }
    
    const data = await response.json();
    return {
      condition: data.weather[0].main,
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      wind: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      description: data.weather[0].description
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    // Return mock data if API fails
    return {
      condition: 'Sunny',
      temperature: 25,
      humidity: 60,
      wind: 10,
      description: 'Clear sky'
    };
  }
};
