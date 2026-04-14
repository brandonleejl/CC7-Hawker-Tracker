import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Camera, History as HistoryIcon, User } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Dashboard from './components/Dashboard';
import MealLogger from './components/MealLogger';
import History from './components/History';
import { Meal, UserProfile, DEFAULT_TARGETS } from './types';

export default function App() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [profile, setProfile] = useState<UserProfile>({
    name: "User",
    medicalConditions: ["Hypertension"], // Default for demo
    dailyTargets: DEFAULT_TARGETS,
  });

  useEffect(() => {
    const savedMeals = localStorage.getItem('hawker_meals');
    if (savedMeals) {
      setMeals(JSON.parse(savedMeals));
    }
  }, []);

  const handleMealLogged = (newMeal: Meal) => {
    const updatedMeals = [...meals, newMeal];
    setMeals(updatedMeals);
    localStorage.setItem('hawker_meals', JSON.stringify(updatedMeals));
  };

  return (
    <div className="min-h-screen bg-orange-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-brand-orange/10 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-black tracking-tight text-slate-800 uppercase">
              Hawker<span className="text-brand-orange">Tracker</span>
            </h1>
          </div>
          <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center border-2 border-brand-yellow">
            <User className="w-5 h-5 text-brand-orange" />
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-6">
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsContent value="dashboard">
            <Dashboard meals={meals} targets={profile.dailyTargets} />
          </TabsContent>
          
          <TabsContent value="log">
            <MealLogger 
              onMealLogged={handleMealLogged} 
              medicalConditions={profile.medicalConditions} 
            />
          </TabsContent>
          
          <TabsContent value="history">
            <History meals={meals} />
          </TabsContent>

          {/* Bottom Navigation */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-orange/10 px-6 py-3 z-50">
            <div className="max-w-md mx-auto">
              <TabsList className="grid grid-cols-3 w-full bg-transparent gap-2">
                <TabsTrigger 
                  value="dashboard" 
                  className="data-[state=active]:bg-brand-orange data-[state=active]:text-white rounded-xl py-3 flex flex-col items-center gap-1 transition-all"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase">Home</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="log" 
                  className="data-[state=active]:bg-brand-orange data-[state=active]:text-white rounded-xl py-3 flex flex-col items-center gap-1 transition-all"
                >
                  <Camera className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase">Log</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="history" 
                  className="data-[state=active]:bg-brand-orange data-[state=active]:text-white rounded-xl py-3 flex flex-col items-center gap-1 transition-all"
                >
                  <HistoryIcon className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase">History</span>
                </TabsTrigger>
              </TabsList>
            </div>
          </div>
        </Tabs>
      </main>
    </div>
  );
}
