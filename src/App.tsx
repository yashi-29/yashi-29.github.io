import { useCallback, useState } from 'react';
import { Loader } from './components/Loader';
import { Chrome } from './components/Chrome';
import { Cursor } from './components/Cursor';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Runs } from './sections/Runs';
import { Artifacts } from './sections/Artifacts';
import { Index } from './sections/Index';
import { Signals } from './sections/Signals';
import { Contact } from './sections/Contact';
import { useGlobalReveal } from './hooks/useInView';
import { useSmoothScroll } from './hooks/useMotion';

export default function App() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  useSmoothScroll(ready);
  useGlobalReveal(ready);

  return (
    <>
      <a className="skip" href="#context">Skip to content</a>
      <Loader onDone={onDone} />
      <Chrome />
      <Cursor />
      <main>
        <Hero ready={ready} />
        <About />
        <Runs />
        <Artifacts />
        <Index />
        <Signals />
        <Contact />
      </main>
    </>
  );
}
