import {useEffect, useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/router';
import {useTheme} from 'next-themes';
import {Sun, Moon} from 'react-feather';

import {asset} from '../utils/asset';

const NAV = [
	{title: 'About', href: '/#about', wide: true},
	{title: 'Research', href: '/#research', wide: true},
	{title: 'Publications', href: '/#publications'},
	{title: 'News', href: '/#news', wide: true},
	{title: 'Projects', href: '/projects/'},
];

const ThemeToggle = (): JSX.Element => {
	const [mounted, setMounted] = useState(false);
	const {resolvedTheme, setTheme} = useTheme();
	useEffect(() => setMounted(true), []);

	const dark = mounted && resolvedTheme === 'dark';
	return (
		<button
			type="button"
			aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
			title={dark ? 'Light theme' : 'Dark theme'}
			className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition hover:border-ink/40 hover:bg-chip"
			onClick={() => setTheme(dark ? 'light' : 'dark')}
		>
			{mounted ? (dark ? <Sun size={16}/> : <Moon size={16}/>) : <span className="h-4 w-4"/>}
		</button>
	);
};

const Header = (): JSX.Element => {
	const [scrolled, setScrolled] = useState(false);
	const {pathname} = useRouter();

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener('scroll', onScroll, {passive: true});
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<header
			className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
				scrolled ? 'border-line bg-paper/80' : 'border-transparent bg-paper/0'
			}`}
		>
			<div className="mx-auto flex h-16 w-full max-w-page items-center gap-3 px-5 sm:gap-6 sm:px-8">
				<Link href="/" className="shrink-0 font-mono text-[13px] tracking-tight text-ink">
					~/<span className="hidden sm:inline">riad-</span>anonto
				</Link>

				<nav className="flex flex-1 items-center justify-end gap-0.5 text-[14px] sm:gap-1">
					{NAV.map(item => {
						const active = item.href === '/projects/' && pathname === '/projects';
						return (
							<Link
								key={item.title}
								href={item.href}
								className={`${item.wide ? 'hidden sm:inline-block' : ''} whitespace-nowrap rounded-full px-2 py-1 transition-colors sm:px-3 ${
									active ? 'bg-ink text-paper' : 'text-ink/70 hover:text-ink'
								}`}
							>
								{item.title}
							</Link>
						);
					})}
					<a
						href={asset('/cv.pdf')}
						target="_blank"
						rel="noopener noreferrer"
						className="whitespace-nowrap rounded-full px-2 py-1 text-ink/70 transition-colors hover:text-ink sm:px-3"
					>
						CV
					</a>
				</nav>

				<ThemeToggle/>
			</div>
		</header>
	);
};

export default Header;
