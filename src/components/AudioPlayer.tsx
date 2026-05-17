import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Settings2,
  FileText,
  Clock
} from 'lucide-react';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';

interface AudioPlayerProps {
  url: string;
  transcript: string;
}

export function AudioPlayer({ url, transcript }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [showTranscript, setShowTranscript] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const handleRateChange = () => {
    const rates = [0.75, 1, 1.25, 1.5];
    const currentIndex = rates.indexOf(playbackRate);
    const nextIndex = (currentIndex + 1) % rates.length;
    const nextRate = rates[nextIndex];
    setPlaybackRate(nextRate);
    if (audioRef.current) audioRef.current.playbackRate = nextRate;
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      if (!isPlaying) audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <audio ref={audioRef} src={url} />
      
      <div className="rounded-3xl bg-muted p-6 shadow-sm ring-1 ring-border">
        {/* Progress Bar */}
        <div className="mb-6">
          <Slider
            value={[currentTime]}
            max={duration || 100}
            step={0.1}
            onValueChange={handleSeek}
            className="cursor-pointer"
          />
          <div className="mt-2 flex justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleReset}
              className="rounded-full p-2 text-muted-foreground hover:bg-background hover:text-primary transition-colors"
              title="Replay"
            >
              <RotateCcw className="h-5 w-5" />
            </button>
            <button 
              onClick={togglePlay}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:scale-110 active:scale-95"
            >
              {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current ml-1" />}
            </button>
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Now Playing</span>
              <span className="text-sm font-medium text-muted-foreground">Audio Stream #01</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={handleRateChange}
              className="flex min-w-[3.5rem] items-center justify-center flex-col gap-0.5"
            >
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Speed</span>
              <Badge variant="secondary" className="px-2 py-0.5 text-xs font-mono">{playbackRate}x</Badge>
            </button>
            
            <button 
              onClick={() => setShowTranscript(!showTranscript)}
              className={`flex flex-col items-center gap-1 transition-colors ${showTranscript ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`}
            >
              <FileText className="h-5 w-5" />
              <span className="text-[10px] font-bold uppercase">Transcript</span>
            </button>
          </div>
        </div>
      </div>

      {showTranscript && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border-2 border-dashed border-primary/20 bg-primary/5 p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <h4 className="flex items-center gap-2 font-heading text-lg font-bold text-primary italic">
              Transcription
            </h4>
            <Badge variant="outline" className="text-[10px] uppercase tracking-widest border-primary/20 text-primary">Hidden Mode Off</Badge>
          </div>
          <p className="leading-relaxed text-muted-foreground italic font-heading">
            {transcript}
          </p>
        </motion.div>
      )}
    </div>
  );
}
