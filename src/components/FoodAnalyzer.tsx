import React, { useState, useRef } from 'react';
import { analyzeFood } from '../lib/gemini';
import { NutrientInfo } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Camera, Upload, Loader2, Salad, Info as InfoIcon } from 'lucide-react';

export const FoodAnalyzer: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [foodInput, setFoodInput] = useState('');
  const [result, setResult] = useState<NutrientInfo | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextAnalyze = async () => {
    if (!foodInput.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await analyzeFood(foodInput);
      setResult(data);
    } catch (error) {
      console.error(error);
      alert('Failed to analyze food. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      setImagePreview(base64);
      setLoading(true);
      setResult(null);
      setFoodInput('');
      
      try {
        const [mimeType, data] = base64.split(';base64,');
        const pureMimeType = mimeType.replace('data:', '');
        const responseData = await analyzeFood({ data, mimeType: pureMimeType });
        setResult(responseData);
      } catch (error) {
        console.error(error);
        alert('Failed to analyze image. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div id="food-analyzer" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-natural-card p-6 rounded-[32px] border border-natural-border shadow-sm space-y-6">
            <h2 className="text-xl font-serif italic text-natural-primary flex items-center gap-2">
              Meal Entry
            </h2>

            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. 2 slices of pepperoni pizza"
                  value={foodInput}
                  onChange={(e) => setFoodInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleTextAnalyze()}
                  className="w-full py-4 pl-12 pr-4 rounded-2xl border border-natural-border focus:ring-2 focus:ring-natural-secondary focus:border-transparent outline-none transition-all bg-[#f9f7f5]"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleTextAnalyze}
                  disabled={loading || !foodInput.trim()}
                  className="flex-1 py-3 px-4 bg-natural-primary hover:bg-emerald-800 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-md active:scale-95 text-xs uppercase tracking-widest"
                >
                  Analyze
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                  className="p-3 bg-white border border-natural-border hover:border-natural-secondary text-gray-600 rounded-xl transition-all hover:bg-natural-bg active:scale-95"
                  title="Upload Image"
                >
                  <Camera className="w-6 h-6" />
                </button>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />
            </div>

            {imagePreview && (
              <div className="relative aspect-square rounded-[32px] overflow-hidden border border-natural-border">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  onClick={() => { setImagePreview(null); setResult(null); }}
                  className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all"
                >
                  <Upload className="w-4 h-4 rotate-180" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-start">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 bg-natural-card border border-natural-border rounded-[32px]"
              >
                <Loader2 className="w-12 h-12 text-natural-primary animate-spin mb-4" />
                <p className="text-natural-secondary font-serif italic text-lg">Deconstructing meal composition...</p>
                <p className="text-gray-400 text-sm mt-1">Cross-referencing nutritional databases</p>
              </motion.div>
            ) : result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="bg-natural-card p-10 rounded-[32px] border border-natural-border shadow-sm space-y-8">
                  <div className="flex justify-between items-start border-b border-natural-border pb-8">
                    <div>
                      <h3 className="text-3xl font-serif italic text-natural-text">{result.foodName}</h3>
                      <p className="text-gray-400 mt-1 uppercase text-[10px] tracking-widest font-bold">Standard Portion: {result.portion}</p>
                    </div>
                    <div className="text-right bg-natural-primary px-6 py-3 rounded-2xl shadow-lg shadow-natural-primary/10">
                      <p className="text-natural-accent text-[10px] uppercase tracking-widest font-bold">Total Energy</p>
                      <p className="text-white font-bold text-3xl tabular-nums">{result.calories} <span className="text-sm font-normal opacity-80">kcal</span></p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="bg-natural-bg p-6 rounded-2xl border border-natural-border text-center">
                      <p className="text-natural-text font-bold text-2xl">{result.protein}g</p>
                      <p className="text-natural-secondary text-[10px] font-bold uppercase tracking-widest mt-1">Protein</p>
                    </div>
                    <div className="bg-natural-bg p-6 rounded-2xl border border-natural-border text-center">
                      <p className="text-natural-text font-bold text-2xl">{result.fat}g</p>
                      <p className="text-natural-secondary text-[10px] font-bold uppercase tracking-widest mt-1">Total Fat</p>
                    </div>
                    <div className="bg-natural-bg p-6 rounded-2xl border border-natural-border text-center col-span-2 md:col-span-1">
                      <p className="text-natural-text font-bold text-2xl">{result.carbs}g</p>
                      <p className="text-natural-secondary text-[10px] font-bold uppercase tracking-widest mt-1">Carbohydrates</p>
                    </div>
                  </div>

                  <div className="bg-natural-secondary p-8 rounded-[32px] text-white shadow-sm flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                       <InfoIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest mb-1">AI Dietitian's Feedback</p>
                      <p className="opacity-90 leading-relaxed font-light text-sm italic">
                        "{result.advice}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-natural-card p-10 rounded-[32px] border border-natural-border shadow-sm">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">Detailed Nutrient Profile</h4>
                  <div className="overflow-hidden rounded-2xl border border-natural-border bg-white">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-natural-bg">
                          <th className="px-6 py-4 text-[10px] font-bold text-natural-secondary uppercase tracking-widest">Nutrient Component</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-natural-secondary uppercase tracking-widest">Amount</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-natural-secondary uppercase tracking-widest">Goal Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-natural-border">
                        <tr>
                          <td className="px-6 py-5 font-medium text-gray-700">Protein</td>
                          <td className="px-6 py-5 text-gray-600 font-semibold">{result.protein}g</td>
                          <td className="px-6 py-5">
                            <div className="w-32 h-2 bg-natural-bg rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-natural-primary transition-all duration-1000" 
                                style={{ width: `${Math.min(100, (result.protein / 50) * 100)}%` }}
                              />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-6 py-5 font-medium text-gray-700">Total Fat</td>
                          <td className="px-6 py-5 text-gray-600 font-semibold">{result.fat}g</td>
                          <td className="px-6 py-5">
                            <div className="w-32 h-2 bg-natural-bg rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-natural-secondary transition-all duration-1000" 
                                style={{ width: `${Math.min(100, (result.fat / 65) * 100)}%` }}
                              />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-6 py-5 font-medium text-gray-700">Carbohydrates</td>
                          <td className="px-6 py-5 text-gray-600 font-semibold">{result.carbs}g</td>
                          <td className="px-6 py-5">
                            <div className="w-32 h-2 bg-natural-bg rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-yellow-600 opacity-60 transition-all duration-1000" 
                                style={{ width: `${Math.min(100, (result.carbs / 275) * 100)}%` }}
                              />
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-6 text-[10px] text-gray-400 italic">
                    * Values are high-precision estimates provided by Gemini AI. Actual nutritional density may vary based on exact preparation and ingredients.
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center bg-white/50 rounded-[32px] border-2 border-dashed border-natural-border">
                <div className="w-20 h-20 bg-natural-border rounded-full flex items-center justify-center mb-6">
                  <Salad className="w-10 h-10 text-natural-secondary" />
                </div>
                <h3 className="text-2xl font-serif italic text-natural-secondary mb-2">No Meal Data Available</h3>
                <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">
                  Provide a meal description or capture a photo. NutriCalc AI will perform a real-time nutritional extraction.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
