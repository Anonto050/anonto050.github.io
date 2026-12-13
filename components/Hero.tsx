import {Container} from './Layout';
import VectorField from './VectorField';
import Socials from './Socials';
import ExtLink from './ExtLink';
import {asset} from '../utils/asset';

const Hero = (): JSX.Element => (
	<section className="relative">
		{/* Mouse-reactive vector field, faded out toward the edges */}
		<VectorField
			className="absolute inset-0 h-full w-full opacity-60 md:opacity-100 [mask-image:radial-gradient(ellipse_70%_80%_at_68%_50%,black_30%,transparent_100%)]"
		/>

		<Container className="relative grid items-center gap-12 py-16 md:grid-cols-[1fr_auto] md:py-24">
			<div className="max-w-2xl">
				<p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
					Computer Science · BUET
				</p>
				<h1 className="mt-4 font-serif text-[2.9rem] leading-[1.05] tracking-tight sm:text-6xl md:text-[4.1rem]">
					Riad Ahmed{' '}
					<span className="underline decoration-accent decoration-[3px] underline-offset-[10px]">Anonto.</span>
				</h1>
				<p className="mt-7 font-serif text-xl leading-relaxed text-ink/85 md:text-[1.4rem]">
					I study where AI systems break: why language models refuse the wrong things, how
					vision–language models can serve low-resource languages, and how to keep the AI in our
					homes and workflows secure.
				</p>
				<p className="mt-4 text-[15px] leading-relaxed text-muted">
					B.Sc. in CSE from <ExtLink href="https://www.buet.ac.bd">BUET</ExtLink>, now an Associate Software Engineer
					at <ExtLink href="https://www.therapbd.com/">Therap</ExtLink> working on authentication and platform security.
				</p>
				<Socials className="mt-8"/>
			</div>

			<div className="relative mx-auto md:mx-0">
				<img
					src={asset('/images/anonto.jpg')}
					alt="Portrait of Riad Ahmed Anonto"
					width={260}
					height={260}
					draggable={false}
					className="h-52 w-52 select-none rounded-full object-cover grayscale transition duration-500 hover:grayscale-0 md:h-64 md:w-64"
				/>
			</div>
		</Container>
	</section>
);

export default Hero;
