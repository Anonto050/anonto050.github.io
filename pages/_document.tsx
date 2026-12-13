import {Html, Head, Main, NextScript} from 'next/document';
import {asset} from '../utils/asset';

export default function Document(): JSX.Element {
	return (
		<Html lang="en" suppressHydrationWarning>
			<Head>
				<meta charSet="utf-8"/>
				<link rel="apple-touch-icon" href={asset('/favicon/apple-touch-icon.png')}/>
				<link rel="manifest" href={asset('/site.webmanifest')}/>
			</Head>
			<body>
				<Main/>
				<NextScript/>
			</body>
		</Html>
	);
}
