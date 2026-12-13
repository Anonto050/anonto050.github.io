import Section from './Section';
import publications from './data/publications.json';
import personalInfo from './data/personalInfo.json';

const Authors = ({authors}: {authors: string[]}) => (
	<p className="mt-2 text-[13.5px] leading-relaxed text-muted">
		{authors.map((a, i) => (
			<span key={a}>
				{a === personalInfo.name ? <strong className="font-semibold text-ink">{a}</strong> : a}
				{i < authors.length - 1 ? ', ' : ''}
			</span>
		))}
	</p>
);

const Publications = (): JSX.Element => (
	<Section
		id="publications"
		title="Publications"
		subtitle={
			<>
				Full list on{' '}
				<a className="link" href={personalInfo.socialMedia.GoogleScholar} target="_blank" rel="noopener noreferrer">
					Google Scholar
				</a>
				.
			</>
		}
	>
		<ol className="grid gap-x-12 md:grid-cols-2">
			{publications.map(p => (
				<li key={p.id} id={p.id} className="scroll-mt-24 border-b border-line py-7 first:pt-0 md:[&:nth-child(2)]:pt-0">
					<div className="flex items-center gap-2">
						<span className="font-mono text-[12px] text-muted">[{p.id}]</span>
						<span className="chip-accent">{p.venue}</span>
						{p.status !== 'Accepted' && <span className="chip">{p.status}</span>}
						{p.note && <span className="chip">{p.note}</span>}
					</div>
					<h3 className="mt-3 font-serif text-[1.2rem] leading-snug">{p.title}</h3>
					<Authors authors={p.authors}/>
					<p className="mt-3 text-[14px] leading-relaxed text-ink/70">{p.tldr}</p>
					<div className="mt-3 flex gap-4 text-[13.5px]">
						{p.links.map(l => (
							<a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link">
								{l.name}
								<span aria-hidden className="ml-0.5 text-muted">↗</span>
							</a>
						))}
					</div>
				</li>
			))}
		</ol>
	</Section>
);

export default Publications;
