import { useState } from 'react';
import Landing from './components/Landing';
import Quiz from './components/Quiz';
import Loading from './components/Loading';
import Results from './components/Results';

// Simple state management for the app flow
type AppState = 'landing' | 'quiz' | 'loading' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [userScores, setUserScores] = useState<Record<string, number>>({});
  const [sliderValue, setSliderValue] = useState(50);

  const startQuiz = () => setAppState('quiz');

  const finishQuiz = (scores: Record<string, number>, finalSliderValue: number) => {
    setUserScores(scores);
    setSliderValue(finalSliderValue);
    setAppState('loading');

    // Simulate loading time (can be passed to Loading component or handled here)
    setTimeout(() => {
      setAppState('results');
    }, 5000);
  };

  const retakeQuiz = () => {
    setUserScores({});
    setSliderValue(50);
    setAppState('landing');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans selection:bg-teal-500 selection:text-white overflow-x-hidden">
      <div className="container mx-auto px-4 py-8 relative">
        {appState === 'landing' && <Landing onStart={startQuiz} />}
        {appState === 'quiz' && <Quiz onFinish={finishQuiz} />}
        {appState === 'loading' && <Loading />}
        {appState === 'results' && (
          <Results
            scores={userScores}
            sliderValue={sliderValue}
            onRetake={retakeQuiz}
          />
        )}
      </div>
    </div>
  );
}

export default App;
