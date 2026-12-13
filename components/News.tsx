import Section from './Section';
import data from './data/personalInfo.json';

const News = (): JSX.Element => (
	<Section id="news" title="News">
		<ul className="max-w-3xl">
			{data.news.map(n => (
				<li key={n.date + n.update} className="grid gap-1 border-b border-line py-5 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
					<span className="font-mono text-[12.5px] text-muted sm:pt-0.5">{n.date}</span>
					<p className="text-[15px] leading-relaxed text-ink/80">
						{n.update}{' '}
						{n.link && (
							<a href={n.link} target="_blank" rel="noopener noreferrer" className="link whitespace-nowrap text-[13.5px]">
								{n.linkText || 'Details'}
								<span aria-hidden className="ml-0.5 text-muted">↗</span>
							</a>
						)}
					</p>
				</li>
			))}
		</ul>
	</Section>
);

export default News;
