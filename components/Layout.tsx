// components/Layout.tsx
import {useState, useEffect} from 'react';
import {useScrollPosition} from '@n8tb1t/use-scroll-position';
import {useTheme} from 'next-themes';

import Header from './Header';
import Footer from './Footer';

interface Props {
  children: React.ReactNode;
}

const COMPACT_SCALE = 0.9;
const WIDTH_COMP = (1 / COMPACT_SCALE) * 100;

const Layout = ({children}: Props): JSX.Element => {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const {resolvedTheme, setTheme} = useTheme();

  useEffect(() => setMounted(true), []);
  useScrollPosition(({currPos}) => setScrolled(currPos.y <= -20), [scrolled]);

  return (
    <>
      <Header mounted={mounted} resolvedTheme={resolvedTheme} setTheme={setTheme} scrolled={scrolled}/>
      <main className="w-full px-3 sm:px-4 md:px-6 overflow-x-clip">
        <div
          className="
            origin-top mx-auto pb-2 max-w-6xl
            [&>section:last-child]:mb-0
            [&>section:last-child]:pb-0
          "
          style={{
            transform: `scale(${COMPACT_SCALE})`,
            transformOrigin: 'top center',
            width: `${WIDTH_COMP}%`,
          }}
        >
          {children}
        </div>
      </main>
      <Footer/>
    </>
  );
};

export default Layout;
