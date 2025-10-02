import Link from 'next/link';
import Image from 'next/image';
import NavLink from './NavLink';
import { Sun, Moon } from 'react-feather';

interface HeaderProps {
  mounted: any;
  resolvedTheme: any;
  setTheme: any;
  scrolled: any;
}

const Header = ({ mounted, resolvedTheme, setTheme, scrolled }: HeaderProps): JSX.Element => {
  return (
    <header
      className={`z-10 pt-10 pb-1 mb-10 pl-0 top-0 right-0 left-0 transition border-b ${scrolled ? 'border-gray-400' : 'bg-transparent border-transparent'} sticky w-screen backdrop-filter backdrop-blur-md`}
    >
      <div className="h-0 pb-6 px-4 max-w-6xl w-full flex items-center justify-between mx-auto">
        {/* Logo */}
        <Link href="/">
          <Image
            className="cursor-pointer transition-colors flex !p-1 rounded-md mr-8 hover:bg-gray-300 text-lg dark:filter dark:invert"
            src="/favicon/favicon.svg"
            width={45}
            height={45}
            alt="favicon"
          />
        </Link>

        {/* Navigation Links */}
        <nav className="flex flex-grow justify-center space-x-6">
          <NavLink title="About" href="/#about" />
          <NavLink title="Publications" href="/#research-experience" />
          <NavLink title="Projects" href="/projects" />
          <NavLink title="Misc" href="/misc" />
        </nav>

        {/* Theme Toggle Button */}
        <button
          type="button"
          aria-label="Change theme"
          className="cursor-pointer hover:bg-gray-300 p-1 dark:hover:bg-gray-600 focus:outline-none focus:ring focus:border-blue-30 rounded-md"
          disabled={!mounted}
          onClick={() => {
            setTheme(resolvedTheme === 'light' ? 'dark' : 'light');
          }}
        >
          <abbr title="Switch theme">
            {mounted ? (
              resolvedTheme === 'light' ? <Moon size={22} /> : <Sun size={22} />
            ) : (
              <span className="inline-block w-[22px] h-[22px]" aria-hidden />
            )}
          </abbr>
        </button>
      </div>
    </header>
  );
};

export default Header;
