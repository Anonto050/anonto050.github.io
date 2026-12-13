import Link from 'next/link';
import {Container} from '../components/Layout';
import {LostDoodle} from '../components/Doodles';

const NotFound = (): JSX.Element => (
	<Container className="flex flex-col items-center py-24 text-center">
		<LostDoodle className="doodle w-64"/>
		<h1 className="mt-6 font-serif text-4xl">This page wandered off.</h1>
		<p className="mt-3 text-muted">The link may be old, or the page has moved.</p>
		<Link href="/" className="link mt-6">Back to the homepage</Link>
	</Container>
);

export default NotFound;
