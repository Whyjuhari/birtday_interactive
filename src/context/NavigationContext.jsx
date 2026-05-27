import { createContext, useContext, useState } from 'react';

const NavigationContext = createContext(null);

const LINEAR_FLOW = [
  'passcode',
  'quiz',
  'quiz-result',
  'love-meter',
  'music-player',
  'invitation',
  'home',
];

const EXPLORE_PAGES = ['dresscode', 'photo-dump', 'letter', 'rundown'];

export function NavigationProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('passcode');
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = back

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizScore, setQuizScore]     = useState(0);

  function navigateTo(page) {
    const fromIdx = LINEAR_FLOW.indexOf(currentPage);
    const toIdx   = LINEAR_FLOW.indexOf(page);
    if (fromIdx !== -1 && toIdx !== -1) {
      setDirection(toIdx > fromIdx ? 1 : -1);
    } else if (EXPLORE_PAGES.includes(page)) {
      setDirection(1);
    } else {
      setDirection(-1); // back to home from explore
    }
    setCurrentPage(page);
  }

  function nextInFlow() {
    const idx = LINEAR_FLOW.indexOf(currentPage);
    if (idx !== -1 && idx < LINEAR_FLOW.length - 1) {
      navigateTo(LINEAR_FLOW[idx + 1]);
    }
  }

  const isExplorePage = EXPLORE_PAGES.includes(currentPage);

  return (
    <NavigationContext.Provider
      value={{
        currentPage,
        direction,
        navigateTo,
        nextInFlow,
        isExplorePage,
        quizAnswers,
        setQuizAnswers,
        quizScore,
        setQuizScore,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be used within NavigationProvider');
  return ctx;
}
