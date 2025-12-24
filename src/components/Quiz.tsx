import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { questions, QuestionOption } from '../data/questions';
import { genreDatabase } from '../data/genreDatabase';
import { ArrowRight, BookOpen, Headphones } from 'lucide-react'; // Using Lucide React for icons where possible

// Helper to render HTML strings safely (for SVG/custom icons)
// In a real app we might use a proper library or different structure, but for this port:
const HtmlContent = ({ html, className }: { html: string, className?: string }) => (
    <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

// Map some FontAwesome class names to generic placeholders or Lucide icons if desired.
// For now, we will assume we might load FontAwesome via CDN or replace them.
// Let's add FontAwesome CDN to index.html to support the existing data structure's icons.

interface QuizProps {
  onFinish: (scores: Record<string, number>, sliderValue: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userScores, setUserScores] = useState<Record<string, number>>({});
  const [currentSelections, setCurrentSelections] = useState<Record<string, number>>({});
  const [sliderValue, setSliderValue] = useState(50);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  // Reset selections when question changes
  useEffect(() => {
    setCurrentSelections({});
  }, [currentQuestionIndex]);

  // Check if current question has been answered (selection made)
  // Slider is always "answered" by default unless we enforce interaction
  const isAnswered = currentQuestion.type === 'slider' || Object.keys(currentSelections).length > 0;

  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);

  const toggleSelection = (index: number, option: QuestionOption) => {
      if (selectedOptionIndex === index) {
          setSelectedOptionIndex(null);
          setCurrentSelections({});
      } else {
          setSelectedOptionIndex(index);
          const scores = option.scores.split(',');
          const selectionScores: Record<string, number> = {};
          scores.forEach(genre => {
            if (genreDatabase[genre]) {
                selectionScores[genre] = 1; // Score weight
            }
          });
          setCurrentSelections(selectionScores);
      }
  };

  const handleNext = () => {
    // Commit scores
    const updatedScores = { ...userScores };
    Object.entries(currentSelections).forEach(([genre, score]) => {
        updatedScores[genre] = (updatedScores[genre] || 0) + score;
    });

    setUserScores(updatedScores);
    setSelectedOptionIndex(null); // Reset UI selection

    if (isLastQuestion) {
      onFinish(updatedScores, sliderValue);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="bg-gray-800 bg-opacity-70 rounded-xl p-4 md:p-8 mb-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Question <span className="text-teal-400">{currentQuestion.id}</span>/{questions.length}</h2>
                <div className="w-24 md:w-48 bg-gray-700 rounded-full h-2.5">
                    <div
                        className="bg-teal-500 h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <h3 className="text-xl md:text-2xl mb-8 font-medium text-gray-200">{currentQuestion.text}</h3>

                    {currentQuestion.type === 'selection' && currentQuestion.options && (
                        <div className={`grid grid-cols-1 ${currentQuestion.options.length > 2 ? 'sm:grid-cols-2' : ''} gap-6`}>
                            {currentQuestion.options.map((option, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => toggleSelection(idx, option)}
                                    className={`
                                        cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200 transform hover:scale-[1.02]
                                        ${selectedOptionIndex === idx
                                            ? 'border-teal-400 bg-gray-700 shadow-[0_0_15px_rgba(45,212,191,0.3)]'
                                            : 'border-transparent bg-gray-800 hover:bg-gray-700'}
                                    `}
                                >
                                    {option.imageUrl && (
                                        <div className="relative h-48 w-full overflow-hidden">
                                            <img src={option.imageUrl} alt={option.text} className="w-full h-full object-cover" />
                                            {selectedOptionIndex === idx && (
                                                <div className="absolute inset-0 bg-teal-500 bg-opacity-20"></div>
                                            )}
                                        </div>
                                    )}

                                    <div className="p-5 flex flex-col items-center justify-center text-center h-full">
                                        {option.svg && <HtmlContent html={option.svg} className="mb-4" />}
                                        {option.icon && <i className={`${option.icon} text-5xl mb-4 text-gray-400`}></i>}

                                        <h4 className="font-bold text-lg text-white">{option.text}</h4>
                                        {option.description && option.description !== option.text && !option.description.includes('-') && (
                                            <p className="text-gray-400 text-sm mt-2">{option.description}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {currentQuestion.type === 'slider' && currentQuestion.sliderLabels && (
                         <div className="my-12 px-4">
                            <div className="flex justify-between text-lg mb-4 text-gray-300">
                                <span className="flex items-center gap-2">{currentQuestion.sliderLabels.left} <BookOpen size={18} /></span>
                                <span className="flex items-center gap-2">{currentQuestion.sliderLabels.right} <Headphones size={18} /></span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="100"
                                value={sliderValue}
                                onChange={(e) => setSliderValue(parseInt(e.target.value))}
                                className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-teal-500"
                            />
                            <div className="flex justify-between text-xs mt-4 text-gray-500 italic">
                                <span>{currentQuestion.sliderLabels.subLeft}</span>
                                <span className="text-center">{currentQuestion.sliderLabels.subCenter}</span>
                                <span className="text-right">{currentQuestion.sliderLabels.subRight}</span>
                            </div>
                        </div>
                    )}

                </motion.div>
            </AnimatePresence>
        </div>

        <div className="text-center mt-8">
            <button
                onClick={handleNext}
                disabled={!isAnswered}
                className={`
                    bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center mx-auto
                    ${!isAnswered ? 'opacity-50 cursor-not-allowed grayscale' : 'shadow-lg hover:shadow-teal-500/50'}
                `}
            >
                {isLastQuestion ? 'Reveal My Vibe' : 'Next Question'}
                {!isLastQuestion && <ArrowRight className="ml-2" size={20} />}
            </button>
        </div>
    </div>
  );
};

export default Quiz;
