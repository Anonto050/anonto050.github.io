// pages/_app.tsx
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { ThemeProvider } from 'next-themes';

import Layout from '../components/Layout';
import personalInfo from '../components/data/personalInfo.json';
import GoogleTag from '../components/GoogleTag';

import 'tailwindcss/tailwind.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" enableSystem defaultTheme="system">
      <GoogleTag />
      <Head>
        <title>{personalInfo.name}</title>
        <link rel="canonical" href={personalInfo.domain} />
        <link rel="icon" href="/favicon/favicon.ico" />
        <meta name="description" content={`${personalInfo.name}'s personal website`} />
        <meta property="og:description" content={`${personalInfo.name}'s personal website`} />
        <meta property="og:image" content="/favicon/favicon.ico" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <Layout>
        {/* wider content area */}
        <main className="flex flex-col m-auto leading w-full max-w-7xl items-start px-6">
          <Component {...pageProps} />
        </main>
      </Layout>
    </ThemeProvider>
  );
}
