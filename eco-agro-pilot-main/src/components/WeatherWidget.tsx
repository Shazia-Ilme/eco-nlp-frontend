import { Cloud, CloudRain, Sun, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const WeatherWidget = () => {
  const { user, updateUser } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getWeatherIcon = (condition: string) => {
    const lower = condition.toLowerCase();
    if (lower.includes('rain') || lower.includes('drizzle')) {
      return <CloudRain className="w-12 h-12 text-primary animate-pulse" />;
    } else if (lower.includes('cloud')) {
      return <Cloud className="w-12 h-12 text-muted-foreground" />;
    }
    return <Sun className="w-12 h-12 text-accent animate-pulse" />;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const refreshWeather = async () => {
    if (!user) return;
    
    setIsRefreshing(true);
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY || 'demo';
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${user.city},${user.country}&units=metric&appid=${apiKey}`
      );
      
      if (!response.ok) throw new Error('Weather fetch failed');
      
      const data = await response.json();
      const weather = {
        condition: data.weather[0].main,
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed * 3.6),
        description: data.weather[0].description
      };
      
      updateUser({ weather });
      toast.success('Weather updated successfully!');
    } catch (error) {
      toast.error('Failed to refresh weather. Please try again.');
    } finally {
      setIsRefreshing(false);
    }
  };

  if (!user || !user.weather) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 mb-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {getWeatherIcon(user.weather.condition)}
          <div>
            <h2 className="text-2xl font-bold">
              {getGreeting()}, {user.username}! 🌱
            </h2>
            <p className="text-muted-foreground">
              Welcome back, <span className="font-semibold">{user.role}</span> from {user.city}, {user.country}
            </p>
            <p className="text-sm text-muted-foreground">
              It's currently <span className="font-semibold">{user.weather.condition.toLowerCase()}</span>
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-primary">
            {user.weather.temperature}°C
          </div>
          <div className="text-sm text-muted-foreground">
            Humidity: {user.weather.humidity}% · Wind: {user.weather.wind} km/h
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={refreshWeather}
            disabled={isRefreshing}
            className="mt-2"
          >
            <RefreshCw className={`w-4 h-4 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherWidget;
