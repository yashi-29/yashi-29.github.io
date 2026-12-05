import { useInView } from '../hooks/useInView';

/** MediaPipe's 21-point hand topology, drawn as the ASL case study's visual. */
const P: [number, number][] = [
  [100, 222],
  [70, 202], [48, 177], [33, 152], [22, 129],
  [74, 130], [68, 96], [64, 72], [61, 48],
  [98, 124], [98, 86], [98, 60], [98, 34],
  [121, 129], [126, 94], [129, 71], [131, 50],
  [141, 142], [151, 116], [157, 99], [162, 81],
];
const E: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20], [0, 17],
];

export function HandLandmarks() {
  const [ref, on] = useInView<SVGSVGElement>({ threshold: 0.35 });
  return (
    <svg
      ref={ref}
      className="hand"
      data-on={on}
      viewBox="0 0 190 250"
      role="img"
      aria-label="Diagram of the 21 hand landmarks MediaPipe tracks: wrist, and four joints on each finger"
    >
      {E.map(([a, b], i) => (
        <line
          key={i}
          x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]}
          pathLength={1}
          style={{ '--i': i } as React.CSSProperties}
        />
      ))}
      {P.map(([x, y], i) => (
        <g key={i} style={{ '--i': i } as React.CSSProperties}>
          <rect x={x - 3.5} y={y - 3.5} width={7} height={7} />
          {[0, 4, 8, 12, 16, 20].includes(i) && (
            <text x={x + 7} y={y + 3}>{i}</text>
          )}
        </g>
      ))}
    </svg>
  );
}
