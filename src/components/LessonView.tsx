import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Circle, 
  ChevronRight, 
  BookOpen, 
  Mic, 
  MessageSquare,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  RefreshCcw,
  Trophy,
  Volume2,
  Sparkles,
  Loader2
} from 'lucide-react';
import { Lesson, Question } from '../data/lessons';
import { AudioPlayer } from './AudioPlayer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

type Stage = 'pre' | 'while' | 'post' | 'result';

interface LessonViewProps {
  lesson: Lesson;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function LessonView({ lesson, onComplete, onBack }: LessonViewProps) {
  const [stage, setStage] = useState<Stage>('pre');
  const [prediction, setPrediction] = useState('');
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [speakingResponse, setSpeakingResponse] = useState('');
  const [score, setScore] = useState(0);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);

  const calculateScore = () => {
    let correct = 0;
    lesson.quiz.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) correct++;
    });
    return Math.round((correct / lesson.quiz.length) * 100);
  };

  const handleEvaluate = async () => {
    if (!speakingResponse || speakingResponse.length < 20) {
      toast.error('Please write at least 2 sentences for evaluation.');
      return;
    }

    setIsEvaluating(true);
    try {
      const resp = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonTitle: lesson.title,
          speakingPrompt: lesson.speakingPrompt,
          response: speakingResponse
        })
      });

      if (!resp.ok) throw new Error("Server error");
      const data = await resp.json();
      setAiFeedback(data.feedback);
      toast.success('Evaluation complete!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to get AI feedback. Please try again.');
    } finally {
      setIsEvaluating(false);
    }
  };
  const handleNextStage = () => {
    if (stage === 'pre') setStage('while');
    else if (stage === 'while') {
      if (!isQuizSubmitted) {
        toast.error('Please submit your quiz first!');
        return;
      }
      setStage('post');
    }
    else if (stage === 'post') {
      const finalScore = calculateScore();
      setScore(finalScore);
      setStage('result');
      onComplete(finalScore);
    }
  };

  const handleQuizSubmit = () => {
    if (Object.keys(userAnswers).length < lesson.quiz.length) {
      toast.error('Please answer all questions!');
      return;
    }
    setIsQuizSubmitted(true);
    toast.success('Quiz submitted! Check your answers.');
  };

  const handleRetry = () => {
    setStage('pre');
    setUserAnswers({});
    setIsQuizSubmitted(false);
    setPrediction('');
    setSpeakingResponse('');
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Step Indicator */}
      <div className="mb-12 flex items-center justify-center">
        <div className="flex w-full max-w-lg items-center justify-between">
          {[
            { id: 'pre', label: 'Pre-Listening', icon: Lightbulb },
            { id: 'while', label: 'While-Listening', icon: Volume2 },
            { id: 'post', label: 'Post-Listening', icon: MessageSquare }
          ].map((s, idx) => {
            const isActive = stage === s.id;
            const isDone = (stage === 'while' && idx < 1) || 
                           (stage === 'post' && idx < 2) || 
                           (stage === 'result');
            
            return (
              <div key={s.id} className="flex flex-col items-center gap-2">
                <div className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                  isActive ? 'border-primary bg-primary text-primary-foreground shadow-lg scale-110' :
                  isDone ? 'border-primary bg-primary/10 text-primary' :
                  'border-muted-foreground/20 text-muted-foreground'
                }`}>
                  {isDone ? <CheckCircle2 className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
                  {idx < 2 && (
                    <div className={`absolute left-10 w-24 h-0.5 md:w-32 transition-colors duration-500 ${isDone ? 'bg-primary' : 'bg-muted'}`} />
                  )}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {stage === 'pre' && (
          <motion.div
            key="pre"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="text-center">
              <Badge variant="outline" className="mb-4 text-primary border-primary/20 bg-primary/5 uppercase tracking-widest">Stage 01</Badge>
              <h2 className="font-heading text-4xl text-primary">{lesson.title}</h2>
              <p className="mt-2 text-muted-foreground max-w-2xl mx-auto italic">
                {lesson.topicDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <Card className="border-none bg-muted/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Essential Vocabulary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {lesson.vocabulary.map((item, i) => (
                    <div key={i} className="group rounded-xl border bg-background p-4 transition-all hover:border-primary/40 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-base font-bold text-primary">{item.word}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{item.definition}</p>
                      <div className="mt-2 text-xs italic text-primary/60 bg-primary/5 p-2 rounded">
                        "{item.example}"
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="space-y-8">
                <Card className="border-none bg-primary/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg text-primary">
                      <HelpCircle className="h-5 w-5" />
                      Prediction
                    </CardTitle>
                    <CardDescription>{lesson.predictionQuestion}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea 
                      placeholder="Type your thoughts here..." 
                      className="resize-none bg-background min-h-[120px]"
                      value={prediction}
                      onChange={(e) => setPrediction(e.target.value)}
                    />
                  </CardContent>
                </Card>

                <Card className="border-none bg-secondary/20">
                  <CardHeader>
                    <CardTitle className="text-lg">Warm-up Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium text-primary leading-relaxed">
                      {lesson.warmUpActivity}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            <div className="flex justify-end pt-8">
              <button 
                onClick={handleNextStage}
                className="flex items-center gap-2 rounded-full bg-primary px-10 py-4 font-bold text-primary-foreground shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                Start Listening
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}

        {stage === 'while' && (
          <motion.div
            key="while"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
            <div className="text-center">
               <Badge variant="outline" className="mb-4 text-primary border-primary/20 bg-primary/5 uppercase tracking-widest">Stage 02</Badge>
               <h2 className="font-heading text-4xl text-primary leading-none">Immersive Listening</h2>
            </div>

            <AudioPlayer url={lesson.audioUrl} transcript={lesson.transcript} />

            <Separator className="bg-primary/10" />

            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-2xl text-primary">Comprehension Quiz</h3>
                  <p className="text-sm text-muted-foreground">Test your understanding of the materials.</p>
                </div>
                <Badge variant="secondary" className="font-bold">
                  {Object.keys(userAnswers).length} / {lesson.quiz.length} Answered
                </Badge>
              </div>

              <div className="space-y-6">
                {lesson.quiz.map((q, qIdx) => (
                  <Card key={q.id} className={`overflow-hidden transition-all duration-300 ${isQuizSubmitted ? 'border-primary/20' : 'hover:border-primary/30'}`}>
                    <CardHeader className="bg-muted/30">
                      <div className="flex items-start gap-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                          {qIdx + 1}
                        </div>
                        <CardTitle className="text-base font-medium leading-tight pt-1">
                          {q.text}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="grid grid-cols-1">
                        {q.options.map((option, oIdx) => {
                          const isSelected = userAnswers[q.id] === oIdx;
                          const isCorrect = oIdx === q.correctAnswer;
                          let statusClass = 'text-muted-foreground hover:bg-muted/50';
                          
                          if (isQuizSubmitted) {
                            if (isCorrect) statusClass = 'bg-green-100 text-green-700 font-semibold';
                            else if (isSelected && !isCorrect) statusClass = 'bg-red-100 text-red-700 font-semibold';
                          } else if (isSelected) {
                            statusClass = 'bg-primary/10 text-primary font-semibold border-l-4 border-primary';
                          }

                          return (
                            <button
                              key={oIdx}
                              disabled={isQuizSubmitted}
                              onClick={() => setUserAnswers(prev => ({ ...prev, [q.id]: oIdx }))}
                              className={`flex items-center justify-between px-6 py-4 text-left text-sm transition-all border-b last:border-0 ${statusClass}`}
                            >
                              <div className="flex items-center gap-3">
                                {isSelected ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <Circle className="h-4 w-4 shrink-0 opacity-20" />}
                                {option}
                              </div>
                              {isQuizSubmitted && isCorrect && <Badge className="bg-green-500 hover:bg-green-500 border-none">Correct</Badge>}
                              {isQuizSubmitted && isSelected && !isCorrect && <Badge variant="destructive" className="border-none">Incorrect</Badge>}
                            </button>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {!isQuizSubmitted ? (
                 <div className="flex justify-center">
                    <button 
                      onClick={handleQuizSubmit}
                      className="rounded-full bg-primary px-12 py-4 font-bold text-primary-foreground shadow-lg transition-all hover:scale-105 active:scale-95"
                    >
                      Check My Answers
                    </button>
                 </div>
              ) : (
                <div className="flex justify-center pt-4">
                  <button 
                    onClick={handleNextStage}
                    className="flex items-center gap-2 rounded-full bg-primary px-12 py-4 font-bold text-primary-foreground shadow-lg transition-all hover:scale-105 active:scale-95"
                  >
                    Continue to Discussion
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {stage === 'post' && (
          <motion.div
            key="post"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
             <div className="text-center">
               <Badge variant="outline" className="mb-4 text-primary border-primary/20 bg-primary/5 uppercase tracking-widest">Stage 03</Badge>
               <h2 className="font-heading text-4xl text-primary">Response & Speaking</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-none bg-muted/30">
                <CardHeader>
                  <CardTitle className="text-lg">Critical Thinking</CardTitle>
                  <CardDescription>Consider the following questions:</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {lesson.discussionQuestions.map((q, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                        Q{i + 1}
                      </div>
                      <p className="text-sm font-medium leading-relaxed italic text-muted-foreground">
                        {q}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-none bg-primary text-primary-foreground shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground border-none">Active Task</Badge>
                    <Mic className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-xl">Speaking Challenge</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-sm font-medium leading-relaxed opacity-90 italic font-heading text-lg">
                    "{lesson.speakingPrompt}"
                  </p>
                  
                  <div className="space-y-4">
                    <Textarea 
                      placeholder="Outline your thoughts or type a draft response here..." 
                      className="bg-primary-foreground/10 border-none text-primary-foreground placeholder:text-primary-foreground/50 resize-none min-h-[150px]"
                      value={speakingResponse}
                      onChange={(e) => setSpeakingResponse(e.target.value)}
                    />
                    
                    <button 
                      disabled={isEvaluating}
                      onClick={handleEvaluate}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary-foreground px-6 py-4 font-bold text-primary transition-all hover:bg-secondary disabled:opacity-50"
                    >
                       {isEvaluating ? (
                         <Loader2 className="h-5 w-5 animate-spin" />
                       ) : (
                         <Sparkles className="h-5 w-5 fill-current" />
                       )}
                       {isEvaluating ? 'Evaluating...' : 'Get AI Feedback'}
                    </button>

                    <AnimatePresence>
                      {aiFeedback && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 rounded-xl bg-primary-foreground/20 p-4 border border-primary-foreground/30"
                        >
                          <div className="flex items-center gap-2 mb-2 text-primary-foreground">
                            <Sparkles className="h-4 w-4" />
                            <span className="text-xs font-bold uppercase tracking-widest">Tutor Feedback</span>
                          </div>
                          <p className="text-sm italic leading-relaxed text-primary-foreground/90">
                            {aiFeedback}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Separator className="bg-primary-foreground/20" />

                    <button className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-primary-foreground/40 px-6 py-4 font-bold text-primary-foreground transition-all hover:bg-primary-foreground/10">
                       <Mic className="h-5 w-5" />
                       Record My Answer
                    </button>
                    <p className="text-[10px] text-center opacity-60 uppercase tracking-widest font-bold">
                      Supported browsers only • Microphones required
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-center pt-8">
              <button 
                onClick={handleNextStage}
                className="flex items-center gap-2 rounded-full bg-primary px-12 py-4 font-bold text-primary-foreground shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                Finish Lesson
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}

        {stage === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <div className="relative mb-8">
               <div className="absolute inset-0 scale-150 animate-pulse bg-primary/5 rounded-full" />
               <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl">
                 <Trophy className="h-16 w-16" />
               </div>
            </div>
            
            <h2 className="font-heading text-5xl text-primary">Congratulations!</h2>
            <p className="mt-4 text-xl text-muted-foreground">You completed <span className="font-bold text-primary">"{lesson.title}"</span></p>
            
            <div className="mt-12 w-full max-w-sm space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Mastery Level</span>
                <span className="text-4xl font-heading font-bold text-primary">{score}%</span>
              </div>
              <Progress value={score} className="h-3 shadow-inner" />
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                 <div className="rounded-2xl border bg-muted/30 p-4">
                   <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">XP Earned</p>
                   <p className="text-xl font-bold text-primary">+100</p>
                 </div>
                 <div className="rounded-2xl border bg-muted/30 p-4">
                   <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Focus Time</p>
                   <p className="text-xl font-bold text-primary">{lesson.duration}</p>
                 </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <button 
                onClick={onBack}
                className="rounded-full border-2 border-primary px-8 py-3 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Back to Dashboard
              </button>
              <button 
                 onClick={handleRetry}
                 className="flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-bold text-primary-foreground shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                <RefreshCcw className="h-4 w-4" />
                Try Lesson Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
