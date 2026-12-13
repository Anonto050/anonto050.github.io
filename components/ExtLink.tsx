interface Props {
	href: string;
	children: React.ReactNode;
	className?: string;
}

const ExtLink = ({href, children, className = ''}: Props): JSX.Element => (
	<a href={href} className={`link ${className}`} target="_blank" rel="noopener noreferrer">
		{children}
	</a>
);

export default ExtLink;
