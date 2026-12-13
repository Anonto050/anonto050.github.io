import type {AppProps} from 'next/app';
import Head from 'next/head';
import {ThemeProvider} from 'next-themes';
import {Newsreader, Inter, JetBrains_Mono, Caveat} from 'next/font/google';

import Layout from '../components/Layout';
import GoogleTag from '../components/GoogleTag';
import personalInfo from '../components/data/personalInfo.json';
import {asset} from '../utils/asset';

import '../styles/globals.css';

const serif = Newsreader({subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap'});
const sans = Inter({subsets: ['latin'], variable: '--font-sans', display: 'swap'});
const mono = JetBrains_Mono({subsets: ['latin'], variable: '--font-mono', display: 'swap'});
const hand = Caveat({subsets: ['latin'], variable: '--font-hand', display: 'swap'});

const description = `${personalInfo.name}: research on LLM safety, vision–language models and ML for security.`;

export default function App({Component, pageProps}: AppProps) {
	return (
		<ThemeProvider attribute="class" enableSystem defaultTheme="system">
			<GoogleTag/>
			<Head>
				<title>{personalInfo.name}</title>
				<link rel="canonical" href={personalInfo.domain}/>
				<link rel="icon" href={asset('/favicon/favicon.ico')}/>
				<meta name="description" content={description}/>
				<meta property="og:title" content={personalInfo.name}/>
				<meta property="og:description" content={description}/>
				<meta property="og:image" content={asset('/images/anonto.jpg')}/>
				<meta property="og:locale" content="en_US"/>
				<meta property="og:type" content="website"/>
				<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
			</Head>

			<div className={`${serif.variable} ${sans.variable} ${mono.variable} ${hand.variable} font-sans`}>
				<Layout>
					<Component {...pageProps}/>
				</Layout>
			</div>
		</ThemeProvider>
	);
}
