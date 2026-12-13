import {Container} from './Layout';

interface Props {
	id: string;
	title: string;
	subtitle?: React.ReactNode;
	children: React.ReactNode;
}

// A page section with a serif heading and a hairline above it.
const Section = ({id, title, subtitle, children}: Props): JSX.Element => (
	<section id={id} className="pt-12 md:pt-16">
		<Container>
			<div className="border-t border-line pt-10 md:pt-12">
				<h2 className="section-title">{title}</h2>
				{subtitle && <p className="section-sub max-w-2xl">{subtitle}</p>}
				<div className="mt-10">{children}</div>
			</div>
		</Container>
	</section>
);

export default Section;
