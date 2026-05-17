/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Trophy, 
  BarChart3, 
  Layers, 
  CheckCircle2, 
  ArrowLeft,
  GraduationCap
} from 'lucide-react';
import { lessons, Level, Category, Lesson } from './data/lessons';
import { UserProgress, ViewState } from './types';
import { Dashboard } from './components/Dashboard';
import { LessonView } from './components/LessonView';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [view, setView] = useState<ViewState>('dashboard');
  const [currentLessonId, setCurrentLessonId] = useState<string | null>(null);
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('listening-lab-progress');
    return saved ? JSON.parse(saved) : { completedLessons: [], scores: {} };
  });

  useEffect(() => {
    localStorage.setItem('listening-lab-progress', JSON.stringify(progress));
  }, [progress]);

  const handleStartLesson = (id: string) => {
    setCurrentLessonId(id);
    setView('lesson');
    window.scrollTo(0, 0);
  };

  const handleBackToDashboard = () => {
    setView('dashboard');
    setCurrentLessonId(null);
    window.scrollTo(0, 0);
  };

  const handleCompleteLesson = (id: string, score: number) => {
    setProgress(prev => ({
      completedLessons: prev.completedLessons.includes(id) 
        ? prev.completedLessons 
        : [...prev.completedLessons, id],
      scores: { ...prev.scores, [id]: Math.max(score, prev.scores[id] || 0) }
    }));
  };

  const currentLesson = lessons.find(l => l.id === currentLessonId);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/10 selection:text-primary">
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div 
            className="flex cursor-pointer items-center gap-2" 
            onClick={handleBackToDashboard}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold leading-none tracking-tight text-primary">
                Listening Lab
              </h1>
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground/60">
                Level Up Your English
              </p>
            </div>
          </div>

          <div className="hidden md:flex md:items-center md:gap-8">
            <button className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Courses</button>
            <button className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Resources</button>
            <button className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Community</button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm font-semibold text-primary">
              <Trophy className="h-4 w-4" />
              <span>{progress.completedLessons.length * 100} XP</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {view === 'dashboard' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard 
                lessons={lessons} 
                progress={progress} 
                onStartLesson={handleStartLesson} 
              />
            </motion.div>
          ) : currentLesson ? (
            <motion.div
              key="lesson"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6 flex items-center">
                <button 
                  onClick={handleBackToDashboard}
                  className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  Back to Dashboard
                </button>
              </div>
              <LessonView 
                lesson={currentLesson} 
                onComplete={(score) => handleCompleteLesson(currentLesson.id, score)} 
                onBack={handleBackToDashboard}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      <footer className="mt-20 border-t bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <h3 className="font-heading text-lg font-bold text-primary">Listening Lab</h3>
              </div>
              <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                A modern platform dedicated to helping students achieve mastery in English listening and comprehension through authentic materials.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Navigation</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-primary cursor-pointer">Beginner Path</li>
                <li className="hover:text-primary cursor-pointer">Intermediate Path</li>
                <li className="hover:text-primary cursor-pointer">Advanced Path</li>
                <li className="hover:text-primary cursor-pointer">Weekly Content</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Support</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-primary cursor-pointer">Help Center</li>
                <li className="hover:text-primary cursor-pointer">Community Forum</li>
                <li className="hover:text-primary cursor-pointer">Contact Us</li>
                <li className="hover:text-primary cursor-pointer">Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Interactive Listening Lab. Improve your listening skills daily.
          </div>
        </div>
      </footer>
      <Toaster position="top-center" />
    </div>
  );
}

