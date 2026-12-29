import Image from 'next/image';

const COUNT = 13;

/** One row of small movie and series posters drifting sideways (pauses on hover, still under reduced motion). */
export default function PosterStrip() {
  const loop = Array.from({ length: COUNT * 2 }, (_, i) => i);
  return (
    <div className="posters" role="region" aria-label="A few of the movie and series covers in the True4K VOD library">
      <ul className="posters__track">
        {loop.map((_, i) => (
          <li key={i} className="posters__item" aria-hidden={i >= COUNT ? 'true' : undefined}>
            <Image
              src={`/images/posters/tk-poster-${String((i % COUNT) + 1).padStart(2, '0')}.webp`}
              alt={i >= COUNT ? '' : 'Cover of a movie or series in the True4K VOD library'}
              width={400}
              height={600}
              sizes="160px"
              unoptimized
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
