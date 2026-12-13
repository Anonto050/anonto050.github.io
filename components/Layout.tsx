import Header from './Header';
import Footer from './Footer';

const Layout = ({children}: {children: React.ReactNode}): JSX.Element => (
	<>
		<Header/>
		<main className="overflow-x-clip">{children}</main>
		<Footer/>
	</>
);

export default Layout;

// Shared page-width wrapper used by every section.
export const Container = ({children, className = ''}: {children: React.ReactNode; className?: string}): JSX.Element => (
	<div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>
);
