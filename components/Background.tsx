import Section from './Section';
import ExtLink from './ExtLink';
import info from './data/personalInfo.json';
import awards from './data/awards.json';
import leadership from './data/leadership.json';
import skills from './data/skills.json';

const Label = ({children}: {children: React.ReactNode}) => (
	<h3 className="mb-5 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">{children}</h3>
);

const Entry = ({title, href, sub, when, children}: {title: string; href?: string; sub: string; when: string; children?: React.ReactNode}) => (
	<div className="border-b border-line py-5 first:pt-0">
		<div className="flex flex-wrap items-baseline justify-between gap-x-4">
			<p className="font-serif text-lg">{href ? <ExtLink href={href}>{title}</ExtLink> : title}</p>
			<span className="font-mono text-[12px] text-muted">{when}</span>
		</div>
		<p className="mt-0.5 text-[14px] text-muted">{sub}</p>
		{children && <div className="mt-2 text-[14.5px] leading-relaxed text-ink/75">{children}</div>}
	</div>
);

export const Experience = (): JSX.Element => {
	const work = info.workExperience[0];
	const [buet, college] = info.education;
	return (
		<Section id="experience" title="Experience & education">
			<div className="grid gap-12 md:grid-cols-2 md:gap-16">
				<div>
					<Label>Work</Label>
					<Entry title={work.companyName} href={work.link} sub={`${work.jobTitle} · ${work.location}`} when={`${work.startDate} – ${work.endDate}`}>
						{work.responsibilities}
					</Entry>
				</div>
				<div>
					<Label>Education</Label>
					<Entry title="Bangladesh University of Engineering and Technology" href={buet.link} sub={`B.Sc. in Computer Science & Engineering · CGPA ${buet.cgpa}`} when={`${buet.startDate} – ${buet.endDate}`}>
						Coursework: {buet.notableCourses}
					</Entry>
					<Entry title={college.name} href={college.link} sub="Higher Secondary Certificate" when={`${college.startDate} – ${college.endDate}`}/>
				</div>
			</div>
		</Section>
	);
};

export const Honors = (): JSX.Element => (
	<Section id="honors" title="Honors, service & skills">
		<div className="grid gap-12 md:grid-cols-2 md:gap-16">
			<div>
				<Label>Honors & awards</Label>
				<ul>
					{awards.map(a => (
						<li key={a.title} className="grid grid-cols-[3.5rem_1fr] gap-3 border-b border-line py-3.5 first:pt-0">
							<span className="font-mono text-[12.5px] text-muted">{a.year === '—' ? '' : a.year}</span>
							<div>
								<p className="text-[15px] leading-snug">
									{a.link ? <ExtLink href={a.link}>{a.title}</ExtLink> : a.title}
								</p>
								{a.org && <p className="mt-0.5 text-[13px] text-muted">{a.org}</p>}
							</div>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-12">
				<div>
					<Label>Leadership & service</Label>
					<ul>
						{leadership.map(l => (
							<li key={l.org + l.role} className="border-b border-line py-3.5 first:pt-0">
								<div className="flex flex-wrap items-baseline justify-between gap-x-4">
									<p className="text-[15px]">
										<span className="font-medium">{l.role}</span>
										<span className="text-muted"> · {l.org}</span>
									</p>
									<span className="font-mono text-[12px] text-muted">{l.period}</span>
								</div>
							</li>
						))}
					</ul>
				</div>

				<div>
					<Label>Skills</Label>
					<dl className="space-y-4 text-[14px]">
						{[
							['ML & data', skills.frameworks.filter(f => ['PyTorch', 'TensorFlow', 'scikit-learn', 'Pandas', 'Matplotlib'].includes(f))],
							['Languages', skills.languages],
							['Engineering', [...skills.frameworks.filter(f => !['PyTorch', 'TensorFlow', 'scikit-learn', 'Pandas', 'Matplotlib'].includes(f)), ...skills.tools, ...skills.databases]],
						].map(([label, items]) => (
							<div key={label as string}>
								<dt className="mb-2 text-muted">{label}</dt>
								<dd className="flex flex-wrap gap-1.5">
									{(items as string[]).map(s => <span key={s} className="chip">{s}</span>)}
								</dd>
							</div>
						))}
					</dl>
				</div>
			</div>
		</div>
	</Section>
);
