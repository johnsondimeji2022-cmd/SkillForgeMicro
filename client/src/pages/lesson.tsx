import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, XCircle, HelpCircle, Zap, Trophy } from "lucide-react";
import { Link } from "wouter";
import confetti from "canvas-confetti";

const questions = [
  {
    id: 1,
    type: "multiple-choice",
    question: "What is the correct way to define a function in Python?",
    options: [
      { id: "a", text: "function myFunction() {}" },
      { id: "b", text: "def myFunction():" },
      { id: "c", text: "func myFunction() :" },
      { id: "d", text: "define myFunction[]" },
    ],
    correctId: "b",
    explanation: "In Python, functions are defined using the 'def' keyword followed by the function name and parentheses.",
  },
  {
    id: 2,
    type: "fill-blank",
    question: "Complete the code to print 'Hello World'",
    codeSnippet: "_____('Hello World')",
    options: [
      { id: "a", text: "echo" },
      { id: "b", text: "console.log" },
      { id: "c", text: "print" },
      { id: "d", text: "System.out.println" },
    ],
    correctId: "c",
    explanation: "Python uses the print() function to output text to the console.",
  },
  {
    id: 3,
    type: "multiple-choice",
    question: "Which data type is immutable?",
    options: [
      { id: "a", text: "List" },
      { id: "b", text: "Dictionary" },
      { id: "c", text: "Tuple" },
      { id: "d", text: "Set" },
    ],
    correctId: "c",
    explanation: "Tuples are immutable sequences, meaning their elements cannot be changed after creation.",
  },
];

export default function Lesson() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "incorrect">("idle");
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQ = questions[currentQIndex];

  useEffect(() => {
    setProgress(((currentQIndex) / questions.length) * 100);
  }, [currentQIndex]);

  const handleSelect = (id: string) => {
    if (status !== "idle") return;
    setSelectedOption(id);
  };

  const handleCheck = () => {
    if (!selectedOption) return;
    
    const isCorrect = selectedOption === currentQ.correctId;
    setStatus(isCorrect ? "correct" : "incorrect");
    
    if (isCorrect) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#8b5cf6', '#f97316', '#ffffff']
      });
    }
  };

  const handleNext = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedOption(null);
      setStatus("idle");
    } else {
      setCompleted(true);
      setProgress(100);
      confetti({
        particleCount: 300,
        spread: 100,
        origin: { y: 0.5 },
        scalar: 1.2
      });
    }
  };

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center space-y-6">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-32 h-32 rounded-full bg-gradient-to-br from-secondary to-orange-600 flex items-center justify-center shadow-[0_0_50px_rgba(249,115,22,0.5)]"
        >
          <Trophy className="h-16 w-16 text-white" />
        </motion.div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-heading text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-400">
            Quest Complete!
          </h1>
          <p className="text-muted-foreground text-lg">You've earned 50 XP and kept your streak alive.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full max-w-md mt-8">
          <div className="bg-card/50 p-4 rounded-2xl border border-white/10">
            <p className="text-muted-foreground text-sm">Accuracy</p>
            <p className="text-2xl font-bold text-green-400">100%</p>
          </div>
          <div className="bg-card/50 p-4 rounded-2xl border border-white/10">
            <p className="text-muted-foreground text-sm">Time</p>
            <p className="text-2xl font-bold text-blue-400">2:14</p>
          </div>
        </div>

        <Link href="/">
          <button className="mt-8 bg-white text-background hover:bg-gray-200 px-8 py-3 rounded-xl font-bold text-lg flex items-center gap-2 transition-colors">
            Back to Dashboard
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto min-h-[80vh] flex flex-col">
      {/* Header Progress */}
      <div className="mb-8 space-y-4">
        <div className="flex justify-between items-center text-sm font-medium text-muted-foreground">
          <span onClick={() => setCompleted(true)} className="cursor-pointer hover:text-white">Exit Drill</span>
          <div className="flex items-center gap-1 text-secondary">
            <Zap className="h-4 w-4 fill-current" />
            <span>Streak Safe</span>
          </div>
        </div>
        <div className="h-3 bg-card rounded-full overflow-hidden border border-white/5">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary to-purple-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQIndex}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold font-heading leading-tight">
                {currentQ.question}
              </h2>
              {currentQ.codeSnippet && (
                <div className="bg-slate-950 p-4 rounded-lg border border-white/10 font-mono text-green-400 text-lg shadow-inner">
                  {currentQ.codeSnippet}
                </div>
              )}
            </div>

            <div className="grid gap-3">
              {currentQ.options.map((option) => {
                const isSelected = selectedOption === option.id;
                const isCorrect = option.id === currentQ.correctId;
                
                let cardStyle = "border-white/10 hover:bg-white/5 hover:border-white/20";
                
                if (status === "correct" && isCorrect) {
                  cardStyle = "bg-green-500/20 border-green-500 text-green-200";
                } else if (status === "incorrect" && isSelected) {
                  cardStyle = "bg-red-500/20 border-red-500 text-red-200";
                } else if (isSelected) {
                  cardStyle = "bg-primary/20 border-primary text-primary-foreground shadow-[0_0_15px_rgba(139,92,246,0.2)]";
                }

                return (
                  <motion.button
                    key={option.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(option.id)}
                    disabled={status !== "idle"}
                    className={`relative w-full p-5 rounded-xl border-2 text-left transition-all duration-200 flex items-center justify-between group ${cardStyle}`}
                  >
                    <span className="font-medium text-lg">{option.text}</span>
                    
                    {status === "correct" && isCorrect && <CheckCircle2 className="h-6 w-6 text-green-500" />}
                    {status === "incorrect" && isSelected && <XCircle className="h-6 w-6 text-red-500" />}
                    {status === "idle" && (
                      <div className={`w-5 h-5 rounded-full border-2 ${isSelected ? "border-primary bg-primary" : "border-muted-foreground group-hover:border-white"}`} />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Action */}
      <div className={`mt-8 p-6 -mx-6 md:mx-0 md:rounded-2xl transition-all duration-300 border-t md:border border-white/10 ${
        status === "correct" ? "bg-green-500/10 border-green-500/30" : 
        status === "incorrect" ? "bg-red-500/10 border-red-500/30" : "bg-card/50"
      }`}>
        <div className="flex justify-between items-center">
          {status === "idle" ? (
            <button 
              onClick={handleCheck}
              disabled={!selectedOption}
              className="w-full bg-white text-background font-bold text-lg py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors shadow-lg"
            >
              Check Answer
            </button>
          ) : (
            <div className="w-full flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-full ${status === "correct" ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
                  {status === "correct" ? <CheckCircle2 className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                </div>
                <div>
                  <p className={`font-bold text-lg ${status === "correct" ? "text-green-400" : "text-red-400"}`}>
                    {status === "correct" ? "Excellent!" : "Not quite right..."}
                  </p>
                  <p className="text-sm text-muted-foreground">{currentQ.explanation}</p>
                </div>
              </div>
              <button 
                onClick={handleNext}
                className={`px-8 py-3 rounded-xl font-bold text-white shadow-lg flex items-center gap-2 transition-transform active:scale-95 ${
                  status === "correct" ? "bg-green-600 hover:bg-green-500" : "bg-red-600 hover:bg-red-500"
                }`}
              >
                Continue <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
