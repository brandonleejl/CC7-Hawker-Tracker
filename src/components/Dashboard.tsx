import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { NutritionalInfo, Meal, DEFAULT_TARGETS } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Flame, Droplets, Zap, Brain, Heart, Info } from 'lucide-react';

interface DashboardProps {
  meals: Meal[];
  targets: NutritionalInfo;
}

export default function Dashboard({ meals, targets }: DashboardProps) {
  const today = new Date().setHours(0, 0, 0, 0);
  const todaysMeals = meals.filter(m => m.timestamp >= today);

  const totals = todaysMeals.reduce((acc, m) => ({
    calories: acc.calories + m.nutritionalInfo.calories,
    protein: acc.protein + m.nutritionalInfo.protein,
    fat: acc.fat + m.nutritionalInfo.fat,
    carbs: acc.carbs + m.nutritionalInfo.carbs,
    sugar: acc.sugar + m.nutritionalInfo.sugar,
    sodium: acc.sodium + m.nutritionalInfo.sodium,
  }), { calories: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 0 });

  const macroData = [
    { name: 'Protein', value: totals.protein, color: '#f27d26' },
    { name: 'Fat', value: totals.fat, color: '#f9c80e' },
    { name: 'Carbs', value: totals.carbs, color: '#662e9b' },
  ];

  const getProgressColor = (current: number, target: number) => {
    const ratio = current / target;
    if (ratio > 1) return 'bg-red-500';
    if (ratio > 0.8) return 'bg-orange-500';
    return 'bg-brand-orange';
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Daily Summary Card */}
      <Card className="border-none shadow-xl bg-gradient-to-br from-brand-orange to-orange-600 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Flame className="w-32 h-32" />
        </div>
        <CardHeader>
          <CardTitle className="text-xl font-bold opacity-90">Daily Energy</CardTitle>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black">{totals.calories}</span>
            <span className="text-lg font-medium opacity-70">/ {targets.calories} kcal</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={(totals.calories / targets.calories) * 100} className="h-3 bg-white/20" />
          <div className="flex justify-between text-sm font-bold">
            <span>{Math.max(0, targets.calories - totals.calories)} kcal remaining</span>
            <span>{Math.round((totals.calories / targets.calories) * 100)}%</span>
          </div>
        </CardContent>
      </Card>

      {/* Macro Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-brand-orange/10">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Zap className="w-5 h-5 text-brand-yellow" />
              Macros Today
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-2">
              {macroData.map(m => (
                <div key={m.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: m.color }} />
                  <span className="text-xs font-bold text-slate-500">{m.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-brand-orange/10">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Heart className="w-5 h-5 text-brand-red" />
              Health Risks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="flex items-center gap-2 text-slate-600">
                  <Droplets className="w-4 h-4 text-blue-500" /> Sodium
                </span>
                <span className={totals.sodium > targets.sodium ? 'text-red-500' : 'text-slate-900'}>
                  {totals.sodium} / {targets.sodium} mg
                </span>
              </div>
              <Progress value={(totals.sodium / targets.sodium) * 100} className={`h-2 ${getProgressColor(totals.sodium, targets.sodium)}`} />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="flex items-center gap-2 text-slate-600">
                  <Zap className="w-4 h-4 text-yellow-500" /> Sugar
                </span>
                <span className={totals.sugar > targets.sugar ? 'text-red-500' : 'text-slate-900'}>
                  {totals.sugar} / {targets.sugar} g
                </span>
              </div>
              <Progress value={(totals.sugar / targets.sugar) * 100} className={`h-2 ${getProgressColor(totals.sugar, targets.sugar)}`} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card className="border-none bg-slate-900 text-white overflow-hidden">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2 bg-brand-orange rounded-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-lg font-bold">Smart Suggestions</CardTitle>
            <CardDescription className="text-slate-400">AI-powered advice based on your meals</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="text-sm leading-relaxed italic">
              {todaysMeals.length === 0 
                ? "Log your first meal to get personalized health insights!" 
                : totals.sodium > targets.sodium * 0.8 
                  ? "You've had quite a bit of sodium today. For your next meal, consider something lighter like Sliced Fish Soup (clear broth) to balance it out."
                  : "Great job on your choices today! You're well within your macro targets. Keep it up!"
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
