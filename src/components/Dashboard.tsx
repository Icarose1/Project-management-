import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  Clock, 
  Play, 
  CheckCircle, 
  Star, 
  Zap, 
  BookOpen, 
  Layout,
  BarChart3
} from 'lucide-react';
import { Lesson, Level, Category } from '../data/lessons';
import { UserProgress } from '../types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Progress } from './ui/progress';

interface DashboardProps {
  lessons: Lesson[];
  progress: UserProgress;
  onStartLesson: (id: string) => void;
}

export function Dashboard({ lessons, progress, onStartLesson }: DashboardProps) {
  const [activeLevel, setActiveLevel] = useState<Level | 'All'>('All');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLessons = lessons.filter(lesson => {
    const matchesLevel = activeLevel === 'All' || lesson.level === activeLevel;
    const matchesCategory = activeCategory === 'All' || lesson.category === activeCategory;
    const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesCategory && matchesSearch;
  });

  const completionPercentage = Math.round((progress.completedLessons.length / lessons.length) * 100);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-primary-foreground md:px-12 md:py-24">
        <div className="relative z-10 max-w-2xl">
          <Badge variant="secondary" className="mb-4 bg-primary-foreground/10 text-primary-foreground border-none">
            Welcome to the Lab
          </Badge>
          <h2 className="font-heading text-4xl font-bold leading-tight md:text-6xl">
            Master English through <span className="italic text-secondary">immersive</span> audio.
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/80 md:text-xl">
            Structured lessons designed for senior students to bridge the gap between classroom theory and real-world fluency.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-full bg-secondary px-8 py-4 font-bold text-primary transition-all hover:scale-105 active:scale-95 shadow-lg">
              Start Learning Path
              <Zap className="h-5 w-5 fill-current" />
            </button>
            <div className="flex items-center gap-4 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 backdrop-blur-sm">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-primary bg-muted" />
                ))}
              </div>
              <span className="text-sm font-medium">Join 2,400+ students</span>
            </div>
          </div>
        </div>
        
        {/* Abstract shapes */}
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 flex h-64 w-64 items-center justify-center rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 rotate-12 backdrop-blur-sm">
            <Layout className="h-32 w-32 opacity-20" />
        </div>
      </section>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="border-none bg-muted shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overall Progress
            </CardDescription>
            <CardTitle className="text-3xl font-bold">{completionPercentage}%</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={completionPercentage} className="h-2" />
            <p className="mt-3 text-xs text-muted-foreground">
              {progress.completedLessons.length} of {lessons.length} lessons mastered
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-none bg-muted shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Average Score
            </CardDescription>
            <CardTitle className="text-3xl font-bold">
              {Object.values(progress.scores).length > 0 
                ? (Object.values(progress.scores).reduce((a, b) => a + b, 0) / Object.values(progress.scores).length).toFixed(1)
                : '0'}%
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className={`h-4 w-4 ${i <= 4 ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`} />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-primary text-primary-foreground shadow-lg shadow-primary/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-primary-foreground/70">Daily Challenge</CardDescription>
            <CardTitle className="text-xl">The Urban Commute</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm opacity-90">Listen to a 2-minute conversation about city traffic norms.</p>
          </CardContent>
          <CardFooter>
            <button className="text-sm font-bold underline underline-offset-4 hover:opacity-80">Start Challenge</button>
          </CardFooter>
        </Card>
      </div>

      {/* Filters & Search */}
      <div className="sticky top-20 z-40 bg-background/95 py-4 backdrop-blur-sm">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map(lvl => (
              <button
                key={lvl}
                onClick={() => setActiveLevel(lvl as any)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  activeLevel === lvl 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="Search lessons..." 
              className="pl-10 rounded-full bg-muted border-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-4 overflow-x-auto pb-2 no-scrollbar">
           {['All', 'Daily Life', 'Academic Listening', 'Discussion'].map(cat => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat as any)}
               className={`flex items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors ${
                 activeCategory === cat ? 'text-primary' : 'text-muted-foreground hover:text-primary'
               }`}
             >
               <div className={`h-1.5 w-1.5 rounded-full ${activeCategory === cat ? 'bg-primary' : 'transparent'}`} />
               {cat}
             </button>
           ))}
        </div>
      </div>

      {/* Lesson Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredLessons.map((lesson, idx) => {
            const isCompleted = progress.completedLessons.includes(lesson.id);
            const score = progress.scores[lesson.id];

            return (
              <motion.div
                key={lesson.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <Card 
                  className="lesson-card-hover group h-full cursor-pointer border-none bg-muted/50 overflow-hidden" 
                  onClick={() => onStartLesson(lesson.id)}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    <img 
                      src={`https://images.unsplash.com/photo-${1550000000000 + idx}?auto=format&fit=crop&q=80&w=800`}
                      alt={lesson.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <Badge variant="outline" className="bg-background/50 backdrop-blur-md border-none text-[10px] font-bold">
                        {lesson.duration}
                      </Badge>
                      <Badge className={`border-none text-[10px] font-bold ${
                        lesson.level === 'Beginner' ? 'bg-green-500' : 
                        lesson.level === 'Intermediate' ? 'bg-yellow-500 font-bold' : 'bg-red-500 font-bold '
                      }`}>
                        {lesson.level}
                      </Badge>
                    </div>

                    {isCompleted && (
                      <div className="absolute right-4 top-4 rounded-full bg-primary/20 p-2 backdrop-blur-md">
                        <CheckCircle className="h-5 w-5 text-primary" />
                      </div>
                    )}
                  </div>

                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                         Week {lesson.week} • {lesson.category}
                       </span>
                    </div>
                    <CardTitle className="mt-1 line-clamp-1 text-xl group-hover:text-primary transition-colors">
                      {lesson.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-8">
                    <p className="line-clamp-2 text-sm text-muted-foreground italic font-heading">
                      "{lesson.topicDescription}"
                    </p>
                  </CardContent>
                  <CardFooter className="mt-auto border-t border-muted-foreground/10 pt-4">
                    <div className="flex w-full items-center justify-between">
                      {isCompleted ? (
                        <div className="flex items-center gap-2 text-xs font-bold text-primary">
                          <BarChart3 className="h-3 w-3" />
                          Mastered • {score}%
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                          <BookOpen className="h-3 w-3" />
                          Ready to Start
                        </div>
                      )}
                      
                      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-all group-hover:scale-110 active:scale-95">
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      </button>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredLessons.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="rounded-full bg-muted p-6">
            <Search className="h-10 w-10 text-muted-foreground/50" />
          </div>
          <h3 className="mt-6 text-xl font-bold">No results found</h3>
          <p className="mt-2 text-muted-foreground">Try adjusting your filters or search query.</p>
          <button 
            onClick={() => { setActiveLevel('All'); setActiveCategory('All'); setSearchQuery(''); }}
            className="mt-6 text-sm font-bold text-primary underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
