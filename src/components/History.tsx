import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Meal } from '../types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Clock, ChevronRight } from 'lucide-react';

interface HistoryProps {
  meals: Meal[];
}

export default function History({ meals }: HistoryProps) {
  const sortedMeals = [...meals].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="space-y-4 pb-20">
      <div className="flex justify-between items-center px-2">
        <h2 className="text-2xl font-black text-slate-800">Meal History</h2>
        <span className="text-sm font-bold text-slate-400">{meals.length} meals logged</span>
      </div>

      <ScrollArea className="h-[calc(100vh-200px)]">
        <div className="space-y-3 pr-4">
          {sortedMeals.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-400 font-medium">No meals logged yet.</p>
            </div>
          ) : (
            sortedMeals.map((meal) => (
              <Card key={meal.id} className="border-brand-orange/10 hover:border-brand-orange/30 transition-all cursor-pointer group">
                <CardContent className="p-3">
                  <div className="flex gap-4">
                    {meal.imageUrl ? (
                      <img src={meal.imageUrl} alt={meal.dishName} className="w-20 h-20 rounded-xl object-cover shadow-sm" />
                    ) : (
                      <div className="w-20 h-20 rounded-xl bg-orange-100 flex items-center justify-center">
                        <span className="text-brand-orange font-bold text-xs">No Image</span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="font-black text-slate-800 truncate pr-2">{meal.dishName}</h3>
                        <Badge className={`${
                          meal.healthRating === 'Healthy' ? 'bg-green-500' : 
                          meal.healthRating === 'Moderate' ? 'bg-orange-500' : 'bg-red-500'
                        } text-[10px] px-1.5 py-0`}>
                          {meal.healthRating}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400 mt-1">
                        <Clock className="w-3 h-3" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">
                          {new Date(meal.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div className="flex gap-3 mt-2">
                        <div className="text-[10px] font-black">
                          <span className="text-brand-orange">{meal.nutritionalInfo.calories}</span>
                          <span className="text-slate-400 ml-0.5">KCAL</span>
                        </div>
                        <div className="text-[10px] font-black">
                          <span className="text-slate-600">{meal.nutritionalInfo.protein}g</span>
                          <span className="text-slate-400 ml-0.5">PRO</span>
                        </div>
                        <div className="text-[10px] font-black">
                          <span className="text-slate-600">{meal.nutritionalInfo.sodium}mg</span>
                          <span className="text-slate-400 ml-0.5">SOD</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-orange transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
