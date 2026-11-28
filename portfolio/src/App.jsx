import { useState, useEffect, lazy, Suspense } from 'react';
import ReactMarkdown from 'react-markdown'
import IdentityBadge from './components/IdentityBadge.jsx';
import Panel from './components/Panel.jsx';
import ControlBar, { ControlButton } from './components/ControlBar.jsx';
import MainDisplay from './components/MainDisplay.jsx';
import TodayInfo from './components/TodayInfo.jsx';
import './App.css'

// The intro (and its ring geometry) only loads when it is actually shown.
const Intro = lazy(() => import('./components/intro/Intro.jsx'));

// The intro plays once per browser session. Storage can be unavailable (private mode,
// blocked site data); then the intro simply shows again on the next load.
const ENTERED_KEY = 'kymccormick:entered';

function readEntered() {
  try {
    return sessionStorage.getItem(ENTERED_KEY) === '1';
  } catch {
    return false;
  }
}

function rememberEntered() {
  try {
    sessionStorage.setItem(ENTERED_KEY, '1');
  } catch {
    // Not persisted; harmless.
  }
}

function SpotifyContent() {
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecentTracks = async () => {
      try {
        const response = await fetch('/api/recent-tracks');
        if (!response.ok) {
          throw new Error('Failed to fetch tracks');
        }
        const data = await response.json();
        setTracks(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching recent tracks:', err);
      }
    };

    fetchRecentTracks();
    // refresh every 5 minutes
    const intervalId = setInterval(fetchRecentTracks, 5 * 60 * 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  return(
    <ul className="tracks">
      {tracks.map((track, index) => (
        <li  key={index}> {track.name} <br/> {track.artist}</li>
      ))}
    </ul>
  )

}

function SectionContent({contentType, sectionId, onContentChange }) {
  const [markdownContent, setMarkdownContent] = useState('');
  var endpoint;

  if(contentType == "section") {
    endpoint = `/api/sections/${sectionId}`
  }
  else {
    endpoint = `/api/projects/${sectionId}`
  }


  // defaults to a GET
  useEffect(() => {
    fetch(endpoint)
      .then(response => response.text())
      .then(markdown => setMarkdownContent(markdown))
      .catch(error => console.error(error))
  }, [endpoint]);

  return (
    <ReactMarkdown
      components={{
        // For react-markdown v6+, this is how you handle code blocks
        code({children}) {
          // Log the entire props to see what's available

          // The code content is in the children prop
          const codeContent = String(children).trim();

          if(codeContent.startsWith('button')) {
            const [, contentType, content, text] = codeContent.split(':')

            return (
              <ControlButton className='control-button--inline' label={text} onClick={() => onContentChange({ contentType: contentType, content: content}) } />
            )

          }
        }
      }}
    >
      {markdownContent}
    </ReactMarkdown>
  );
}

// Prompt text in the main display for each content id; unknown ids fall back to the id.
const CONTENT_TITLES = {
  about: 'About',
  resume: 'Resume',
  projects: 'Projects',
  keyidentification: 'Key Identification',
  wikipedia: 'Wikipedia Scraper',
};

function App() {
  const [entered, setEntered] = useState(readEntered);
  const [contentState, setContent] = useState({contentType: "section", content: "about"});

  if (!entered) {
    return (
      <div className="crt">
        <Suspense fallback={<div className="intro-fallback" />}>
          <Intro onEnter={() => { rememberEntered(); setEntered(true); }} />
        </Suspense>
      </div>
    );
  }

  const navItems = [
    { id: 'about', label: 'About', onClick: () => setContent({ contentType: "section", content: "about"}) },
    { id: 'resume', label: 'Resume', onClick: () => setContent({ contentType: "section", content: "resume"}) },
    { id: 'projects', label: 'Projects', onClick: () => setContent({ contentType: "section", content: "projects"}) },
    { id: 'writing', label: 'Writing', onClick: () => console.log('Go to contact') },
    { id: 'git', label: 'Git', onClick: () => location.href='https://github.com/corvo22?tab=repositories' },
  ];
  // Project pages are reached from the Projects section, so keep that control lit.
  const activeNavId = contentState.contentType === "section" ? contentState.content : "projects";
  const contentKind = contentState.contentType === "section" ? "Section" : "Project";

  return (
    <div className="crt">
      <div className="terminal">
        <div className="terminal__col">
          <IdentityBadge />
          <Panel variant="aux" index="01" label="Auxiliary" meta="Module / Spotify">
            <p className="tracks__heading">Most Recent Spotify Songs:</p>
            <SpotifyContent />
          </Panel>
        </div>

        <div className="terminal__col terminal__col--center">
          <ControlBar items={navItems} activeId={activeNavId} />
          <MainDisplay
            title={CONTENT_TITLES[contentState.content] ?? contentState.content}
            state={`${contentKind} / ${contentState.content}`}
          >
            <SectionContent contentType={contentState.contentType} sectionId={contentState.content} onContentChange={setContent}/>
          </MainDisplay>
        </div>

        <div className="terminal__col">
          <Panel variant="sideband" index="03" label="Today">
            <TodayInfo />
          </Panel>
        </div>
      </div>
    </div>
  );
}

export default App
