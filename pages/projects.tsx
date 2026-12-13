import Head from 'next/head';
import {Container} from '../components/Layout';
import projects from '../components/data/projects.json';
import {asset} from '../utils/asset';

const Projects = (): JSX.Element => (
	<>
		<Head>
			<title>Projects · Riad Ahmed Anonto</title>
		</Head>
		<Container className="pt-14 md:pt-20">
			<p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">Engineering</p>
			<h1 className="mt-3 font-serif text-5xl tracking-tight">Projects</h1>
			<p className="section-sub max-w-2xl">
				Things I have built outside research, from an AI language tutor to a small C compiler.
			</p>

			<div className="mt-12 grid gap-10 md:grid-cols-2">
				{projects.map(p => (
					<article key={p.title} className="group">
						<div className="overflow-hidden rounded-xl border border-line bg-chip">
							<img
								src={asset(p.img)}
								alt={`${p.title} screenshot`}
								loading="lazy"
								className="aspect-[16/9] w-full object-cover grayscale-[35%] transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
							/>
						</div>
						<h2 className="mt-5 font-serif text-2xl">{p.title}</h2>
						<p className="mt-1 text-[14px] text-muted">{p.subtitle}</p>
						<p className="mt-3 text-[15px] leading-relaxed text-ink/80">{p.description}</p>
						<ul className="mt-3 list-disc space-y-1 pl-5 text-[14px] leading-relaxed text-ink/70 marker:text-muted">
							{p.bullets.map(b => <li key={b}>{b}</li>)}
						</ul>
						<div className="mt-4 flex flex-wrap items-center gap-1.5">
							{p.tech.map(t => <span key={t} className="chip">{t}</span>)}
						</div>
						<div className="mt-4 text-[14px]">
							{p.links.map(l => (
								<a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link">
									{l.name.replace(/[[\]]/g, '')}
									<span aria-hidden className="ml-0.5 text-muted">↗</span>
								</a>
							))}
						</div>
					</article>
				))}
			</div>
		</Container>
	</>
);

export default Projects;
