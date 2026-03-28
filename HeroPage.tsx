import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

function TypingAnimation() {
  const words = [
    "Hey Cirno-chan, arrange my tomorrow's task.",
    "Do you think I should go hanging out with friends tomorrow instead of revising my AP Physics?"
  ];
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const handleTyping = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 100);

      if (!isDeleting && text === fullText) {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        timer = setTimeout(handleTyping, 500);
      } else {
        timer = setTimeout(handleTyping, typingSpeed);
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <span className="text-lg md:text-2xl font-light tracking-wide text-neutral-400 leading-relaxed">
      {text}
      <span className="animate-pulse text-sky-400 font-mono">_</span>
    </span>
  );
}

export function HeroPage({ onGoToSignup, onGoToLogin }: { onGoToSignup: () => void, onGoToLogin: () => void }) {
  return (
    <div className="h-screen w-screen bg-neutral-950 text-neutral-50 flex flex-col justify-center selection:bg-neutral-800 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-left z-10 w-full max-w-[90rem] mx-auto px-8 md:px-16 lg:px-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h1 className="text-7xl md:text-[10rem] font-mono font-bold tracking-tight text-sky-400 leading-[0.85] mb-8">
              Project<br />CIRNO
            </h1>
            <p className="text-lg md:text-xl text-neutral-400 font-light tracking-wide max-w-md">
              An intelligent, mental-modelling based learning & scheduling platform.
            </p>
          </div>
          <div className="text-right mt-6 md:mt-0 flex items-end justify-end max-w-lg">
            <TypingAnimation />
          </div>
        </div>
        
        <div className="flex flex-col items-end w-full gap-4">
          <button
            onClick={onGoToSignup}
            className="px-8 py-4 bg-neutral-100 text-neutral-950 rounded-full font-medium hover:bg-neutral-300 transition-colors flex items-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
          >
            Getting Started
            <ChevronRight size={20} />
          </button>
          <button 
            onClick={onGoToLogin}
            className="text-neutral-400 hover:text-sky-400 transition-colors text-sm flex items-center gap-1 font-light tracking-wide"
          >
            Already have an account? Click here to login! <ChevronRight size={14} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
