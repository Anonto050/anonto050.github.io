import Section from './Section';
import ExtLink from './ExtLink';
import {RefusalDoodle, CaptionDoodle, SecurityDoodle} from './Doodles';
import publications from './data/publications.json';
import research from './data/researchExperience.json';

const THEMES = [
	{
		key: 'safety',
		title: 'How safe are safety filters?',
		Doodle: RefusalDoodle,
		text: 'Language models refuse some requests and accept others, but the line they draw is often inconsistent. I measure where refusals contradict themselves and why, so that safety behaviour can be made more predictable.',
	},
	{
		key: 'vision',
		title: 'Vision–language models for low-resource languages',
		Doodle: CaptionDoodle,
		text: 'Most multimodal models are built for English. I work on making them see and speak in languages like Bengali, using careful alignment between image regions and words instead of more compute.',
	},
	{
		key: 'security',
		title: 'Security of, and with, AI',
		Doodle: SecurityDoodle,
		text: 'From smart-home owners asking whether their devices are safe, to deepfakes and attacks on image generators, I study how AI can help with security and how it can be attacked itself.',
	},
];

const Research = (): JSX.Element => (
	<Section
		id="research"
		title="Research"
		subtitle="Understanding where AI systems break, and making them safer, more consistent and more useful for everyone."
	>
		<div className="grid gap-12 md:grid-cols-3 md:gap-10">
			{THEMES.map(({key, title, Doodle, text}, i) => {
				const papers = publications.filter(p => p.theme === key);
				return (
					<article key={key} className="doodle-card">
						<Doodle className="doodle w-full"/>
						<p className="mt-4 font-mono text-[12px] text-muted">{String(i + 1).padStart(2, '0')}</p>
						<h3 className="mt-1 font-serif text-[1.4rem] leading-snug">{title}</h3>
						<p className="mt-3 text-[15px] leading-relaxed text-ink/75">{text}</p>
						{papers.length > 0 && (
							<div className="mt-4 flex flex-wrap gap-2">
								{papers.map(p => (
									<a key={p.id} href={`#${p.id}`} className="chip transition hover:bg-accent/10 hover:text-accent">
										{p.short}
										<span className="ml-1.5 text-muted">{p.venue}</span>
									</a>
								))}
							</div>
						)}
					</article>
				);
			})}
		</div>

		<div className="mt-16">
			<h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">Currently working on</h3>
			<ul className="mt-5 grid gap-6 md:grid-cols-2">
				{research.ongoing.map(r => (
					<li key={r.title} className="rounded-xl border border-line p-5">
						<p className="font-serif text-lg leading-snug">{r.title}</p>
						{r.supervisors.length > 0 && (
							<p className="mt-1 text-[13px] text-muted">
								with{' '}
								{r.supervisors.map((s, i) => (
									<span key={s.name}>
										<ExtLink href={s.url}>{s.name}</ExtLink>
										{i < r.supervisors.length - 1 ? ', ' : ''}
									</span>
								))}
							</p>
						)}
						<p className="mt-3 text-[14.5px] leading-relaxed text-ink/75">{r.description}</p>
					</li>
				))}
			</ul>
		</div>
	</Section>
);

export default Research;
