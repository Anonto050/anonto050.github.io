import {useEffect, useRef} from 'react';
import {useTheme} from 'next-themes';

// A grid of short line segments ("vectors") behind the hero. Segments near the
// cursor turn to point at it, grow, pick up colour and get pushed outward,
// forming a soft halo that follows the mouse. With no mouse (touch screens,
// or after a few idle seconds) an invisible cursor drifts slowly instead.

const GAP = 24; // grid spacing, px
const RING = 120; // halo radius, px
const SPREAD = 85; // halo thickness, px

const LIGHT = ['#2563eb', '#7c3aed', '#0891b2', '#db2777'];
const DARK = ['#7aa2ff', '#b794ff', '#5fd4e8', '#ff8cc6'];

type Dash = {x: number; y: number; a: number; seed: number};

const VectorField = ({className = ''}: {className?: string}): JSX.Element => {
	const ref = useRef<HTMLCanvasElement>(null);
	const {resolvedTheme} = useTheme();

	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext('2d');
		if (!canvas || !ctx) {
			return;
		}

		const dark = resolvedTheme === 'dark';
		const palette = dark ? DARK : LIGHT;
		const rest = dark ? '236, 236, 239' : '23, 23, 26';
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		let w = 0;
		let h = 0;
		let dashes: Dash[] = [];
		let raf = 0;
		let visible = true;
		let lastMove = -1e9;
		const pointer = {x: 0, y: 0};
		const cursor = {x: 0, y: 0};

		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = rect.width;
			h = rect.height;
			canvas.width = Math.round(w * dpr);
			canvas.height = Math.round(h * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			dashes = [];
			for (let y = GAP / 2; y < h; y += GAP) {
				for (let x = GAP / 2; x < w; x += GAP) {
					// Deterministic jitter so the grid looks hand-placed
					const s = Math.sin(x * 12.9898 + y * 78.233) * 43_758.5453;
					const seed = s - Math.floor(s);
					dashes.push({x: x + (seed - 0.5) * 8, y: y + (((seed * 7) % 1) - 0.5) * 8, a: seed * Math.PI, seed});
				}
			}

			cursor.x = w * 0.7;
			cursor.y = h * 0.45;
		};

		const onMove = (event: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			pointer.x = event.clientX - rect.left;
			pointer.y = event.clientY - rect.top;
			lastMove = performance.now();
		};

		const draw = (t: number) => {
			// Follow the real pointer, or drift when idle
			const idle = t - lastMove > 2500;
			const tx = idle ? w * (0.62 + 0.26 * Math.sin(t * 0.00023)) : pointer.x;
			const ty = idle ? h * (0.5 + 0.3 * Math.sin(t * 0.00031 + 1.3)) : pointer.y;
			cursor.x += (tx - cursor.x) * (idle ? 0.03 : 0.12);
			cursor.y += (ty - cursor.y) * (idle ? 0.03 : 0.12);

			ctx.clearRect(0, 0, w, h);
			ctx.lineCap = 'round';
			ctx.lineWidth = 1.5;

			for (const d of dashes) {
				const dx = d.x - cursor.x;
				const dy = d.y - cursor.y;
				const dist = Math.hypot(dx, dy) || 1;
				const k = Math.exp(-((dist - RING) ** 2) / (2 * SPREAD * SPREAD)); // 0..1 halo strength

				// Near the halo: point away from the cursor with a slight swirl.
				// Far away: follow a gentle, slowly changing flow field.
				const radial = Math.atan2(dy, dx) + 0.35;
				const flow = Math.sin(d.x * 0.006 + t * 0.00018) + Math.cos(d.y * 0.007 - t * 0.00012);
				const target = k > 0.08 ? radial : flow;
				let diff = target - d.a;
				diff = Math.atan2(Math.sin(diff), Math.cos(diff));
				d.a += diff * (0.06 + k * 0.12);

				const len = 2 + 10 * k;
				const push = 10 * k;
				const cx = d.x + (dx / dist) * push;
				const cy = d.y + (dy / dist) * push;
				const ux = Math.cos(d.a) * len * 0.5;
				const uy = Math.sin(d.a) * len * 0.5;

				ctx.strokeStyle = k > 0.15
					? palette[Math.floor(d.seed * palette.length)]
					: `rgba(${rest}, 0.16)`;
				ctx.globalAlpha = k > 0.15 ? 0.15 + 0.65 * k : 1;
				ctx.beginPath();
				ctx.moveTo(cx - ux, cy - uy);
				ctx.lineTo(cx + ux, cy + uy);
				ctx.stroke();
			}

			ctx.globalAlpha = 1;
		};

		const loop = (t: number) => {
			if (visible) {
				draw(t);
			}

			raf = requestAnimationFrame(loop);
		};

		resize();
		const observer = new ResizeObserver(resize);
		observer.observe(canvas);
		const io = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
		});
		io.observe(canvas);

		if (reduce) {
			// One still frame, settled around the default position
			for (let i = 0; i < 60; i++) {
				draw(0);
			}
		} else {
			window.addEventListener('pointermove', onMove, {passive: true});
			raf = requestAnimationFrame(loop);
		}

		return () => {
			cancelAnimationFrame(raf);
			observer.disconnect();
			io.disconnect();
			window.removeEventListener('pointermove', onMove);
		};
	}, [resolvedTheme]);

	return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`}/>;
};

export default VectorField;
