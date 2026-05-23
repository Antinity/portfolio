'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Lenis from 'lenis';
import { useTransform, useScroll, motion } from 'framer-motion';
import styles from './hero.module.css';

// 16 images per column — seeds repeated twice so the column is 2× taller
// Picsum serves from cache on second request (same seed), so no perf hit
const makeSeeds = (base) => [...base, ...base.map((s) => s + 500)];

const COLUMNS = [
  { seeds: makeSeeds([11, 21, 31, 41, 51, 61, 71, 81]), mult: 0.35 },
  { seeds: makeSeeds([12, 22, 32, 42, 52, 62, 72, 82]), mult: 0.75 },
  { seeds: makeSeeds([13, 23, 33, 43, 53, 63, 73, 83]), mult: 0.25 },
  { seeds: makeSeeds([14, 24, 34, 44, 54, 64, 74, 84]), mult: 0.60 },
  { seeds: makeSeeds([15, 25, 35, 45, 55, 65, 75, 85]), mult: 0.45 },
  { seeds: makeSeeds([16, 26, 36, 46, 56, 66, 76, 86]), mult: 0.80 },
  { seeds: makeSeeds([17, 27, 37, 47, 57, 67, 77, 87]), mult: 0.20 },
];

export default function Home() {
  const wrapper = useRef(null);
  const [vh, setVh] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ['start start', 'end end'],
  });

  // Fixed number of hooks — one per column
  const y0 = useTransform(scrollYProgress, [0, 1], [0, vh * COLUMNS[0].mult]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, vh * COLUMNS[1].mult]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, vh * COLUMNS[2].mult]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, vh * COLUMNS[3].mult]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, vh * COLUMNS[4].mult]);
  const y5 = useTransform(scrollYProgress, [0, 1], [0, vh * COLUMNS[5].mult]);
  const y6 = useTransform(scrollYProgress, [0, 1], [0, vh * COLUMNS[6].mult]);

  const yValues = [y0, y1, y2, y3, y4, y5, y6];

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);

    const onResize = () => setVh(window.innerHeight);
    window.addEventListener('resize', onResize);
    onResize();

    return () => { lenis.destroy(); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <main className={styles.main}>
      <div ref={wrapper} className={styles.scrollWrapper}>
        <div className={styles.gallery}>

          {COLUMNS.map((col, i) => (
            <Column key={i} seeds={col.seeds} y={yValues[i]} />
          ))}

          <div className={styles.dimOverlay} />
          <div className={styles.vignette} />

          <div className={styles.heroText}>
            <h1 className={styles.headline}>eye candy</h1>
          </div>

        </div>
      </div>
    </main>
  );
}

function Column({ seeds, y }) {
  return (
    <motion.div className={styles.column} style={{ y }}>
      {seeds.map((seed, i) => (
        <div key={i} className={styles.imageContainer}>
          <Image
            src={`https://picsum.photos/seed/${seed}/300/380`}
            alt=""
            fill
            sizes="15vw"
          />
        </div>
      ))}
    </motion.div>
  );
}
