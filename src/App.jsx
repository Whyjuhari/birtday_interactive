import { AnimatePresence } from 'framer-motion';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import AppShell from './components/AppShell';

import PasscodePage    from './pages/PasscodePage';
import QuizPage        from './pages/QuizPage';
import QuizResultPage  from './pages/QuizResultPage';
import LoveMeterPage   from './pages/LoveMeterPage';
import MusicPlayerPage from './pages/MusicPlayerPage';
import InvitationPage  from './pages/InvitationPage';
import HomePage        from './pages/HomePage';
import DresscodePage   from './pages/DresscodePage';
import PhotoDumpPage   from './pages/PhotoDumpPage';
import LetterPage      from './pages/LetterPage';
import RundownPage     from './pages/RundownPage';

const PAGE_MAP = {
  'passcode':     PasscodePage,
  'quiz':         QuizPage,
  'quiz-result':  QuizResultPage,
  'love-meter':   LoveMeterPage,
  'music-player': MusicPlayerPage,
  'invitation':   InvitationPage,
  'home':         HomePage,
  'dresscode':    DresscodePage,
  'photo-dump':   PhotoDumpPage,
  'letter':       LetterPage,
  'rundown':      RundownPage,
};

function Router() {
  const { currentPage, direction } = useNavigation();
  const PageComponent = PAGE_MAP[currentPage] ?? PasscodePage;

  return (
    <AppShell>
      <AnimatePresence mode="wait" custom={direction}>
        <PageComponent key={currentPage} />
      </AnimatePresence>
    </AppShell>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <Router />
    </NavigationProvider>
  );
}
