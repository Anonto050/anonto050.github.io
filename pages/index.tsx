import Hero from '../components/Hero';
import About from '../components/About';
import Research from '../components/Research';
import Publications from '../components/Publications';
import News from '../components/News';
import {Experience, Honors} from '../components/Background';

const Index = (): JSX.Element => (
	<>
		<Hero/>
		<About/>
		<Research/>
		<Publications/>
		<News/>
		<Experience/>
		<Honors/>
	</>
);

export default Index;
