import personalInfo from './data/personalInfo.json';
import {Container} from './Layout';
import {WavingBot} from './Doodles';
import Socials from './Socials';

const Footer = (): JSX.Element => (
	<footer className="mt-24 border-t border-line">
		<Container className="flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-end">
			<div className="flex items-end gap-4">
				<WavingBot className="doodle h-16 w-16 shrink-0"/>
				<div>
					<p className="font-serif text-xl">Thanks for stopping by.</p>
					<p className="mt-1 text-[13px] text-muted">
						© {new Date().getFullYear()} {personalInfo.copyright} · Built with Next.js, hosted on GitHub Pages
					</p>
				</div>
			</div>
			<Socials/>
		</Container>
	</footer>
);

export default Footer;
