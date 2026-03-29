import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, User as UserIcon, Info, Sprout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import WeatherWidget from '@/components/WeatherWidget';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSelector from '@/components/LanguageSelector';
import EcosystemClassifier from '@/components/EcosystemClassifier';
import FarmingAdvisor from '@/components/FarmingAdvisor';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Sprout className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold">EcoFarm AI</h1>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSelector />
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={() => navigate('/profile')}>
            <UserIcon className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => navigate('/about')}>
            <Info className="w-5 h-5" />
          </Button>
          <Button variant="destructive" size="icon" onClick={handleLogout}>
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <WeatherWidget />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Tabs defaultValue="classifier" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="classifier" className="text-base">
              🌱 Ecosystem Classifier
            </TabsTrigger>
            <TabsTrigger value="advisor" className="text-base">
              🌾 Farming Advisor
            </TabsTrigger>
          </TabsList>

          <TabsContent value="classifier">
            <EcosystemClassifier />
          </TabsContent>

          <TabsContent value="advisor">
            <FarmingAdvisor />
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

export default Dashboard;