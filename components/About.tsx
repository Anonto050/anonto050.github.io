import ExtLink from './ExtLink';
import Section from './Section';
import {BeyondDoodle} from './Doodles';

const About = (): JSX.Element => (
	<Section id="about" title="About">
		<div className="grid gap-12 md:grid-cols-[1.6fr_1fr] md:gap-16">
			<div>
				<p className="font-serif text-2xl leading-snug md:text-[1.75rem]">
					To use AI for security,
					<br/>
					we first have to secure the AI.
				</p>
				<div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-ink/80">
					<p>
						I graduated in Computer Science and Engineering from{' '}
						<ExtLink href="https://www.buet.ac.bd">BUET</ExtLink>. My research started with my undergraduate
						thesis, on finding and answering the security concerns real people have about their smart homes using
						small language models, with <ExtLink href="https://mshohrabhossain.buet.ac.bd/">Dr. Shohrab Hossain</ExtLink>{' '}
						and <ExtLink href="https://users.encs.concordia.ca/~majumdar">Dr. Suryadipta Majumdar</ExtLink>.
					</p>
					<p>
						That project changed my question. If we want AI to solve security problems, we first need to understand
						the weaknesses of the AI itself. Since then I have worked at the intersection of machine learning,
						security and privacy: how safety filters in LLMs behave, how multimodal models can be attacked and
						defended, and how to build capable models for languages like Bengali.
					</p>
					<p>
						Today I work at <ExtLink href="https://www.therapbd.com/">Therap BD</ExtLink> on the authentication
						server and platform security, and keep doing research alongside. I am always happy to talk about AI/ML,
						security and privacy, and open to collaborations.
					</p>
				</div>
			</div>

			<aside>
				<h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">Beyond research</h3>
				<BeyondDoodle className="doodle mt-4 w-full max-w-[260px]"/>
				<ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink/80">
					<li>Movies and series are where I get fresh ideas and new perspectives.</li>
					<li>I love travelling and discovering new places.</li>
					<li>Former director of the BUET Debating Club.</li>
				</ul>
			</aside>
		</div>
	</Section>
);

export default About;
