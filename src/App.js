import { useState } from 'react';
import { AudioPlayerProvider } from './context/AudioPlayerContext';
import Sidebar from './components/Sidebar/Sidebar';
import MainContent from './components/MainContent/MainContent';
import MusicPlayer from './components/MusicPlayer/MusicPlayer';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import './App.css';

function AppContent() {
  const [activeSection, setActiveSection] = useState('listen-now');
  useKeyboardShortcuts();

  return (
    <div className="App">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <MainContent activeSection={activeSection} />
      <MusicPlayer />
    </div>
  );
}

function App() {
  return (
    <AudioPlayerProvider>
      <AppContent />
    </AudioPlayerProvider>
  );
}

export default App;