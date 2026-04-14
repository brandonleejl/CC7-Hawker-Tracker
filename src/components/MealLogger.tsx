import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { analyzeHawkerFood, AnalysisResult } from '../services/geminiService';
import { Meal } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MealLoggerProps {
  onMealLogged: (meal: Meal) => void;
  medicalConditions: string[];
}

export default function MealLogger({ onMealLogged, medicalConditions }: MealLoggerProps) {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setAnalyzing(true);
    try {
      const analysis = await analyzeHawkerFood(image, medicalConditions);
      setResult(analysis);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleLogMeal = () => {
    if (!result) return;
    const newMeal: Meal = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      dishName: result.dishName,
      nutritionalInfo: result.nutritionalInfo,
      healthRating: result.healthRating,
      imageUrl: image || undefined,
      aiAdvice: result.aiAdvice,
    };
    onMealLogged(newMeal);
    setImage(null);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <Card className="border-brand-orange/20 overflow-hidden">
        <CardHeader className="bg-brand-orange text-white">
          <CardTitle>Log Your Meal</CardTitle>
          <CardDescription className="text-orange-100">Take a photo or upload an image of your hawker food</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col items-center space-y-4">
            {!image ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full aspect-square max-w-sm border-2 border-dashed border-brand-orange/30 rounded-2xl flex flex-col items-center justify-center bg-orange-50/50 hover:bg-orange-50 transition-colors cursor-pointer group"
              >
                <div className="p-4 rounded-full bg-brand-orange/10 group-hover:bg-brand-orange/20 transition-colors">
                  <Camera className="w-12 h-12 text-brand-orange" />
                </div>
                <p className="mt-4 font-medium text-brand-orange">Tap to capture or upload</p>
                <p className="text-xs text-slate-500">PNG, JPG up to 10MB</p>
              </div>
            ) : (
              <div className="relative w-full max-w-sm">
                <img src={image} alt="Preview" className="w-full aspect-square object-cover rounded-2xl shadow-lg" />
                <Button 
                  variant="secondary" 
                  size="icon" 
                  className="absolute top-2 right-2 rounded-full bg-white/80 backdrop-blur"
                  onClick={() => setImage(null)}
                >
                  <AlertCircle className="w-4 h-4" />
                </Button>
              </div>
            )}

            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              accept="image/*" 
              capture="environment"
              className="hidden" 
            />

            {image && !result && (
              <Button 
                onClick={handleAnalyze} 
                disabled={analyzing}
                className="w-full max-w-sm bg-brand-orange hover:bg-brand-orange/90 h-12 text-lg font-bold"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing Dish...
                  </>
                ) : (
                  "Identify & Analyze"
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="border-brand-yellow/30">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl font-black text-slate-800">{result.dishName}</CardTitle>
                    <Badge className={`mt-2 ${
                      result.healthRating === 'Healthy' ? 'bg-green-500' : 
                      result.healthRating === 'Moderate' ? 'bg-orange-500' : 'bg-red-500'
                    }`}>
                      {result.healthRating}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-brand-orange">{result.nutritionalInfo.calories}</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Calories</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <p className="text-sm font-bold text-slate-500">Protein</p>
                    <p className="text-lg font-black text-slate-800">{result.nutritionalInfo.protein}g</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <p className="text-sm font-bold text-slate-500">Fat</p>
                    <p className="text-lg font-black text-slate-800">{result.nutritionalInfo.fat}g</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl text-center">
                    <p className="text-sm font-bold text-slate-500">Carbs</p>
                    <p className="text-lg font-black text-slate-800">{result.nutritionalInfo.carbs}g</p>
                  </div>
                </div>

                <div className="p-4 bg-brand-yellow/10 rounded-2xl border border-brand-yellow/20">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 p-1 bg-brand-yellow rounded-full">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Smart Advice</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{result.aiAdvice}</p>
                    </div>
                  </div>
                </div>

                <Button onClick={handleLogMeal} className="w-full bg-brand-orange hover:bg-brand-orange/90 h-12 text-lg font-bold">
                  Log This Meal
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
