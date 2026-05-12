import React, { useState } from 'react';
import { UserData, Gender, ActivityLevel } from '../types';
import { motion } from 'motion/react';
import { Calculator as CalcIcon, Info } from 'lucide-react';

export const Calculator: React.FC = () => {
  const [formData, setFormData] = useState<UserData>({
    gender: 'male',
    age: 25,
    weight: 70,
    height: 170,
    activityLevel: 'sedentary',
  });

  const [result, setResult] = useState<{ bmr: number; tdee: number } | null>(null);

  const calculate = () => {
    let bmr = (10 * formData.weight) + (6.25 * formData.height) - (5 * formData.age);
    if (formData.gender === 'male') {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    const multipliers: Record<ActivityLevel, number> = {
      sedentary: 1.2,
      lightly_active: 1.375,
      moderately_active: 1.55,
      very_active: 1.725,
      extra_active: 1.9,
    };

    const tdee = bmr * multipliers[formData.activityLevel];

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
    });
  };

  return (
    <div id="tdee-calculator" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 xl:col-span-5 bg-natural-card p-8 rounded-[32px] border border-natural-border shadow-sm">
          <h2 className="text-2xl font-serif italic text-natural-primary mb-6 flex items-center gap-2">
            Personal Metrics
          </h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">Gender</label>
              <div className="flex gap-3">
                {(['male', 'female'] as Gender[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => setFormData({ ...formData, gender: g })}
                    className={`flex-1 py-3 px-4 rounded-xl border transition-all text-sm font-semibold ${
                      formData.gender === g
                        ? 'bg-natural-secondary border-natural-secondary text-white shadow-md'
                        : 'bg-white border-natural-border text-gray-500 hover:border-natural-secondary/30'
                    }`}
                  >
                    {g.charAt(0).toUpperCase() + g.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                  className="w-full py-3 px-4 rounded-xl border border-natural-border focus:ring-2 focus:ring-natural-secondary focus:border-transparent outline-none transition-all bg-[#f9f7f5]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
                  className="w-full py-3 px-4 rounded-xl border border-natural-border focus:ring-2 focus:ring-natural-secondary focus:border-transparent outline-none transition-all bg-[#f9f7f5]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: parseFloat(e.target.value) || 0 })}
                  className="w-full py-3 px-4 rounded-xl border border-natural-border focus:ring-2 focus:ring-natural-secondary focus:border-transparent outline-none transition-all bg-[#f9f7f5]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">Activity Level</label>
              <select
                value={formData.activityLevel}
                onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value as ActivityLevel })}
                className="w-full py-3 px-4 rounded-xl border border-natural-border focus:ring-2 focus:ring-natural-secondary focus:border-transparent outline-none transition-all appearance-none bg-[#f9f7f5] text-sm font-medium"
              >
                <option value="sedentary">Sedentary (Little to no exercise)</option>
                <option value="lightly_active">Lightly Active (1-3 days/week)</option>
                <option value="moderately_active">Moderately Active (3-5 days/week)</option>
                <option value="very_active">Very Active (6-7 days/week)</option>
                <option value="extra_active">Extra Active (Very hard exercise/Physical job)</option>
              </select>
            </div>

            <button
              onClick={calculate}
              className="w-full py-4 px-6 bg-natural-primary hover:bg-emerald-800 text-white font-bold rounded-2xl transition-all shadow-lg shadow-natural-primary/20 mt-4 active:scale-95 text-sm uppercase tracking-widest"
            >
              Analyze Metrics
            </button>
          </div>
        </div>

        <div className="lg:col-span-12 xl:col-span-7 flex flex-col justify-stretch">
          {result ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6 h-full flex flex-col"
            >
              <div className="bg-natural-card p-10 rounded-[32px] border border-natural-border shadow-sm flex-1 flex flex-col justify-center">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-8 text-center">
                  Daily Energy Estimates
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-2 text-center md:text-left">
                    <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">Basal Metabolic Rate</p>
                    <p className="text-5xl font-bold text-natural-text tabular-nums">{result.bmr.toLocaleString()} <span className="text-lg font-light text-gray-400">kcal/day</span></p>
                    <p className="text-xs text-gray-400 italic">Body's baseline needs at rest</p>
                  </div>
                  <div className="bg-natural-primary p-10 rounded-[32px] shadow-xl shadow-natural-primary/10 text-center md:text-left relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                    <p className="text-natural-accent text-[10px] uppercase tracking-widest font-bold mb-1">Target TDEE</p>
                    <p className="text-6xl font-bold text-white tracking-tight tabular-nums">{result.tdee.toLocaleString()}</p>
                    <p className="text-natural-accent text-sm font-medium mt-1">kcal every 24 hours</p>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-natural-secondary rounded-2xl text-white shadow-sm">
                   <h4 className="text-lg font-serif italic mb-2">Health Perspective</h4>
                   <p className="text-sm leading-relaxed opacity-90">
                      Based on your Mifflin-St Jeor profile, to maintain steady weight, aim for {result.tdee.toLocaleString()} kcal. 
                      For controlled fat loss, target a deficit of 300-500 kcal from this value.
                   </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-white/50 rounded-[32px] border-2 border-dashed border-natural-border">
              <div className="w-16 h-16 bg-natural-border rounded-full flex items-center justify-center mb-6">
                <CalcIcon className="w-8 h-8 text-natural-secondary" />
              </div>
              <h3 className="text-xl font-serif italic text-natural-secondary mb-2">Awaiting your metrics</h3>
              <p className="text-gray-400 text-sm max-w-xs mx-auto">
                Fill in your details to generate your curated daily caloric profile.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
