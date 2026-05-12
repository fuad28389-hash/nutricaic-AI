/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calculator } from './components/Calculator';
import { FoodAnalyzer } from './components/FoodAnalyzer';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Salad, BrainCircuit } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'tdee' | 'food'>('tdee');

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-primary/20 selection:text-natural-primary">
      <header className="fixed top-0 left-0 right-0 z-50 bg-natural-primary flex items-center justify-between px-6 md:px-10 h-20 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-natural-card rounded-full flex items-center justify-center">
            <BrainCircuit className="text-natural-primary w-6 h-6" />
          </div>
          <div>
            <h1 className="text-natural-card text-xl font-semibold tracking-tight">NutriCalc AI</h1>
            <p className="text-natural-accent text-[10px] uppercase tracking-widest leading-none">Certified Digital Health Assistant</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-natural-card text-sm font-medium">
          <button
            onClick={() => setActiveTab('tdee')}
            className={`pb-1 transition-all border-b-2 ${
              activeTab === 'tdee'
                ? 'border-natural-card opacity-100'
                : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            TDEE Calculator
          </button>
          <button
            onClick={() => setActiveTab('food')}
            className={`pb-1 transition-all border-b-2 ${
              activeTab === 'food'
                ? 'border-natural-card opacity-100'
                : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            Meal Analysis
          </button>
        </nav>

        <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full border border-white/10">
          <p className="text-[10px] text-natural-accent font-bold uppercase tracking-wider">AI Powered</p>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-50 bg-natural-card shadow-2xl rounded-[32px] p-2 flex gap-2 border border-natural-border">
        <button
          onClick={() => setActiveTab('tdee')}
          className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-2xl transition-all ${
            activeTab === 'tdee' ? 'bg-natural-primary text-white shadow-lg' : 'text-gray-400'
          }`}
        >
          <Activity className="w-5 h-5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">TDEE</span>
        </button>
        <button
          onClick={() => setActiveTab('food')}
          className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-2xl transition-all ${
            activeTab === 'food' ? 'bg-natural-primary text-white shadow-lg' : 'text-gray-400'
          }`}
        >
          <Salad className="w-5 h-5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Analyze</span>
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-32">
        <div className="mb-12">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-4xl font-serif italic text-natural-primary tracking-tight leading-tight mb-4 capitalize">
              {activeTab === 'tdee' ? "Establish your foundation" : "Know exactly what you eat"}
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl font-light leading-relaxed">
              {activeTab === 'tdee' 
                ? "Calculate your Total Daily Energy Expenditure (TDEE) to understand exactly how many calories your body needs to maintain its current weight."
                : "Identify nutritional information from any meal. Simply describe your food or upload a photo for an AI-powered dietary assessment."
              }
            </p>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {activeTab === 'tdee' ? <Calculator /> : <FoodAnalyzer />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="h-10 bg-natural-border px-8 flex items-center justify-between text-[10px] text-natural-secondary uppercase tracking-widest font-bold">
        <span>Server Status: Online</span>
        <span>Mifflin-St Jeor v2.4</span>
        <span className="hidden md:inline">© 2026 NutriCalc AI Assistant</span>
      </footer>
    </div>
  );
}

