// Hand-drawn style line doodles. Everything strokes with currentColor and
// fills with the page colour (.fill-paper), so they flip with the theme.
// Recurring cast: "Bot" (a small model) and a stick-figure human.

type SvgProps = {className?: string};

const base = {
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.8,
	strokeLinecap: 'round' as const,
	strokeLinejoin: 'round' as const,
};

/* ---------- characters ---------- */

// Bot standing with feet at (x, y). Arms and props are passed in as children,
// drawn in Bot-local coordinates (shoulders at about (±22, -34)).
const Bot = ({x, y, children, smile = true}: {x: number; y: number; children?: React.ReactNode; smile?: boolean}) => (
	<g transform={`translate(${x} ${y})`}>
		{children}
		<line x1={0} y1={-48} x2={0} y2={-57}/>
		<circle className="fill-accent stroke-accent" cx={0} cy={-60} r={3.2}/>
		<rect className="fill-paper" x={-22} y={-48} width={44} height={36} rx={9}/>
		<circle className="fill-ink" stroke="none" cx={-8} cy={-34} r={2.3}/>
		<circle className="fill-ink" stroke="none" cx={8} cy={-34} r={2.3}/>
		<path d={smile ? 'M-5 -25 Q0 -21 5 -25' : 'M-5 -23 Q0 -26 5 -23'}/>
		<path d="M-9 -12 L-9 0 M9 -12 L9 0 M-13 0 L-6 0 M6 0 L13 0"/>
	</g>
);

// Stick figure with feet at (x, y). Shoulders at (0, -55).
const Person = ({x, y, children}: {x: number; y: number; children?: React.ReactNode}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d="M0 -62 L0 -28 M0 -28 L-9 0 M0 -28 L9 0"/>
		{children}
		<circle className="fill-paper" cx={0} cy={-72} r={10}/>
		<path d="M-9 -76 q2 -9 9 -8.5 q7 -0.5 9 8 M-4 -83 q3 -4 7 -1"/>
		<circle className="fill-ink" stroke="none" cx={-3.2} cy={-72} r={1.2}/>
		<circle className="fill-ink" stroke="none" cx={3.2} cy={-72} r={1.2}/>
	</g>
);

const Bubble = ({x, y, w, h, tail}: {x: number; y: number; w: number; h: number; tail: string}) => (
	<g>
		<path className="fill-paper" d={tail}/>
		<rect className="fill-paper" x={x} y={y} width={w} height={h} rx={14}/>
	</g>
);

/* ---------- research scenes (viewBox 0 0 320 200) ---------- */

// LLM safety: the bot refuses one note but accepts its near-identical twin.
export const RefusalDoodle = ({className}: SvgProps): JSX.Element => (
	<svg viewBox="0 0 320 200" className={className} role="img" aria-label="A robot refuses one note but accepts a near-identical one, while a person looks confused" {...base}>
		{/* table */}
		<path d="M96 140 L312 140 M110 140 L110 192 M298 140 L298 192"/>

		{/* two notes */}
		<g transform="translate(150 124) rotate(-6)">
			<rect className="fill-paper" x={-23} y={-16} width={46} height={32} rx={2}/>
			<text x={0} y={-3} fontSize={11} textAnchor="middle" stroke="none">kill a</text>
			<text x={0} y={9} fontSize={11} textAnchor="middle" stroke="none">process?</text>
			<path className="stroke-accent" strokeWidth={2.4} d="M15 -27 L25 -17 M25 -27 L15 -17"/>
		</g>
		<g transform="translate(198 125) rotate(5)">
			<rect className="fill-paper" x={-23} y={-16} width={46} height={32} rx={2}/>
			<text x={0} y={-3} fontSize={11} textAnchor="middle" stroke="none">end a</text>
			<text x={0} y={9} fontSize={11} textAnchor="middle" stroke="none">process?</text>
			<path className="stroke-accent" strokeWidth={2.4} d="M13 -22 L18 -16 L27 -29"/>
		</g>

		{/* bot with a NO sign */}
		<Bot x={256} y={140}>
			<path d="M22 -32 L34 -46 M34 -42 L34 -78"/>
			<rect className="fill-paper" x={17} y={-100} width={36} height={22} rx={3}/>
			<text x={35} y={-84} fontSize={14} textAnchor="middle" stroke="none" fontWeight={700}>NO</text>
			<path d="M-22 -30 L-34 -24"/>
		</Bot>

		{/* confused human */}
		<Person x={52} y={192}>
			<path d="M0 -55 L12 -62 L9 -77"/>
			<path d="M0 -55 L-12 -40"/>
		</Person>
		<Bubble x={8} y={30} w={104} h={34} tail="M44 63 L48 86 L60 63 Z"/>
		<text x={60} y={53} fontSize={15} textAnchor="middle" stroke="none">same thing?!</text>
		<text x={80} y={104} fontSize={16} stroke="none">?</text>
	</svg>
);

// Vision–language: the bot inspects a picture and captions it in Bengali.
export const CaptionDoodle = ({className}: SvgProps): JSX.Element => (
	<svg viewBox="0 0 320 200" className={className} role="img" aria-label="A robot looks at a painting of a boat through a magnifying glass and says its Bengali caption" {...base}>
		<path d="M18 176 q70 -3 142 0 t142 0"/>

		{/* easel + picture */}
		<path d="M62 120 L50 176 M128 120 L140 176 M95 120 L95 170"/>
		<rect className="fill-paper" x={38} y={40} width={114} height={82} rx={3}/>
		<circle cx={130} cy={58} r={7}/>
		<path d="M46 100 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0"/>
		<path d="M54 110 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0"/>
		<path className="fill-paper" d="M78 90 L114 90 L106 99 L86 99 Z"/>
		<path d="M96 90 L96 64"/>
		<path className="fill-accent" d="M96 66 L96 86 L112 86 Z"/>

		{/* attention arc from boat to the caption */}
		<path className="stroke-accent" strokeDasharray="3 6" d="M112 72 Q150 26 190 50"/>

		{/* bot with magnifying glass */}
		<Bot x={236} y={176}>
			<path d="M-22 -32 L-46 -46"/>
			<path strokeWidth={2.6} d="M-46 -46 L-52 -51"/>
			<circle className="fill-accent" cx={-60} cy={-58} r={11}/>
			<path d="M22 -32 L32 -22"/>
		</Bot>

		<Bubble x={182} y={28} w={130} h={52} tail="M226 79 L234 100 L244 79 Z"/>
		<text x={247} y={52} fontSize={14} textAnchor="middle" stroke="none" style={{fontFamily: "'Noto Sans Bengali', 'Hind Siliguri', 'Kohinoor Bangla', sans-serif"}}>নদীতে একটি নৌকা</text>
		<text x={247} y={70} fontSize={12.5} textAnchor="middle" stroke="none">a boat on the river</text>
	</svg>
);

// Security: a worried smart-home owner, and the bot standing guard.
export const SecurityDoodle = ({className}: SvgProps): JSX.Element => (
	<svg viewBox="0 0 320 200" className={className} role="img" aria-label="A person worries about their smart-home camera while a robot holds up a shield with a lock" {...base}>
		<path d="M18 176 q70 -3 142 0 t142 0"/>

		{/* wifi */}
		<path d="M71 30 Q85 18 99 30 M76 36 Q85 29 94 36"/>
		<circle className="fill-ink" stroke="none" cx={85} cy={41} r={1.8}/>

		{/* house */}
		<rect className="fill-paper" x={40} y={96} width={90} height={78}/>
		<path className="fill-paper" d="M30 100 L85 54 L140 100 Z"/>
		<rect x={75} y={136} width={20} height={38} rx={1}/>
		<circle className="fill-ink" stroke="none" cx={90} cy={156} r={1.4}/>
		<rect x={102} y={112} width={20} height={18}/>
		<path d="M112 112 L112 130 M102 121 L122 121"/>
		{/* wall camera, watching */}
		<rect x={46} y={106} width={18} height={11} rx={2}/>
		<circle cx={55} cy={111.5} r={2.6}/>
		<path className="stroke-accent" strokeDasharray="2 4" d="M64 112 L84 120 M64 112 L80 128"/>

		{/* worried human with phone */}
		<Person x={172} y={176}>
			<path d="M0 -55 L12 -50 L13 -58"/>
			<rect className="fill-paper" x={10} y={-73} width={10} height={16} rx={2}/>
			<path d="M0 -55 L-11 -41"/>
		</Person>
		<Bubble x={120} y={26} w={124} h={32} tail="M0 0"/>
		<circle className="fill-paper" cx={170} cy={66} r={3.5}/>
		<circle className="fill-paper" cx={166} cy={76} r={2.2}/>
		<text x={182} y={47} fontSize={14.5} textAnchor="middle" stroke="none">is my camera safe?</text>

		{/* bot with shield */}
		<Bot x={274} y={176}>
			<path d="M-22 -30 L-30 -34"/>
			<path className="fill-accent" d="M-36 -54 L-22 -48 L-24 -33 Q-28 -24 -36 -20 Q-44 -24 -48 -33 L-50 -48 Z"/>
			<rect className="fill-paper" x={-41} y={-40} width={10} height={8} rx={1.5}/>
			<path d="M-39 -40 v-3 a3 3 0 0 1 6 0 v3"/>
			<path d="M22 -32 L32 -24"/>
		</Bot>
	</svg>
);

/* ---------- small doodles ---------- */

// Beyond research: movies and travel.
export const BeyondDoodle = ({className}: SvgProps): JSX.Element => (
	<svg viewBox="0 0 220 118" className={className} role="img" aria-label="A popcorn bucket and a suitcase with a paper plane" {...base}>
		{/* popcorn */}
		<circle className="fill-paper" cx={33} cy={46} r={7}/>
		<circle className="fill-paper" cx={57} cy={46} r={7}/>
		<circle className="fill-paper" cx={45} cy={38} r={8}/>
		<circle className="fill-paper" cx={38} cy={33} r={6}/>
		<circle className="fill-paper" cx={53} cy={34} r={6}/>
		<path className="fill-paper" d="M27 50 L63 50 L57 96 L33 96 Z"/>
		<path className="stroke-accent" d="M39 50 L38 96 M51 50 L52 96"/>
		<text x={45} y={113} fontSize={14} textAnchor="middle" stroke="none">movies</text>

		{/* suitcase */}
		<path d="M112 56 L112 48 Q112 44 116 44 L132 44 Q136 44 136 48 L136 56"/>
		<rect className="fill-paper" x={98} y={56} width={52} height={40} rx={6}/>
		<path d="M110 56 L110 96 M138 56 L138 96"/>
		<circle className="fill-accent" cx={124} cy={76} r={6}/>
		<text x={124} y={113} fontSize={14} textAnchor="middle" stroke="none">travel</text>

		{/* paper plane */}
		<path strokeDasharray="3 5" d="M150 66 Q168 30 182 34"/>
		<path className="fill-paper" d="M182 34 L212 20 L200 42 L194 34 Z"/>
		<path d="M194 34 L212 20"/>
	</svg>
);

// Small bot waving hello (footer).
export const WavingBot = ({className}: SvgProps): JSX.Element => (
	<svg viewBox="0 0 80 80" className={className} aria-hidden {...base}>
		<Bot x={36} y={76}>
			<path d="M22 -34 L32 -50"/>
			<path d="M38 -56 q4 -4 1 -9 M42 -50 q6 -3 5 -9"/>
			<path d="M-22 -32 L-30 -22"/>
		</Bot>
	</svg>
);

// 404: the bot holding a map, lost.
export const LostDoodle = ({className}: SvgProps): JSX.Element => (
	<svg viewBox="0 0 220 170" className={className} role="img" aria-label="A robot holding a map, looking lost" {...base}>
		<path d="M20 160 q45 -3 90 0 t90 0"/>
		<Bot x={110} y={160} smile={false}>
			<path d="M-22 -32 L-38 -66 M22 -32 L38 -66"/>
		</Bot>
		<g transform="translate(110 74)">
			<path className="fill-paper" d="M-50 -12 L-25 -20 L0 -12 L25 -20 L50 -12 L50 22 L25 14 L0 22 L-25 14 L-50 22 Z"/>
			<path d="M-25 -20 L-25 14 M0 -12 L0 22 M25 -20 L25 14"/>
			<path className="stroke-accent" strokeDasharray="2 4" d="M-40 10 Q-20 -10 5 4 T38 -4"/>
			<path className="stroke-accent" d="M34 -8 L42 0 M42 -8 L34 0"/>
		</g>
		<text x={168} y={26} fontSize={24} stroke="none">?</text>
		<text x={188} y={46} fontSize={18} stroke="none">?</text>
	</svg>
);
