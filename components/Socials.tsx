import personalInfo from './data/personalInfo.json';
import {asset} from '../utils/asset';

const s = personalInfo.socialMedia;

export const LINKS = [
	{name: 'CV', url: asset('/cv.pdf')},
	{name: 'Google Scholar', url: s.GoogleScholar},
	{name: 'GitHub', url: s.GitHub},
	{name: 'LinkedIn', url: s.LinkedIn},
	{name: 'Email', url: s.Mail},
];

// Text links with a small arrow, in the style of an academic homepage.
const Socials = ({className = ''}: {className?: string}): JSX.Element => (
	<ul className={`flex flex-wrap gap-x-5 gap-y-2 text-[14px] ${className}`}>
		{LINKS.map(l => (
			<li key={l.name}>
				<a
					href={l.url}
					target={l.url.startsWith('mailto:') ? undefined : '_blank'}
					rel="noopener noreferrer"
					className="link"
				>
					{l.name}
					<span aria-hidden className="ml-0.5 text-muted">↗</span>
				</a>
			</li>
		))}
	</ul>
);

export default Socials;
