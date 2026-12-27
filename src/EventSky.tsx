import "./event-sky.css";

// Stylized star charts. Each trail lists the stars to connect in order.
type Chart = {
  name: string;
  points: [number, number][];
  trails: number[][];
  main: number;
  label: [number, number];
  caption: string;
};
const charts: Record<string, Chart> = {
  "build-hours": {
    name: "Orion",
    points: [
      [207, 28],
      [144, 53],
      [260, 65],
      [190, 104],
      [214, 99],
      [236, 93],
      [158, 176],
      [277, 165],
      [101, 89],
      [79, 48],
      [90, 24],
      [312, 88],
      [324, 42],
      [318, 131],
      [213, 130],
    ],
    trails: [
      [10, 9, 8, 1, 0, 2, 11, 12],
      [11, 13],
      [1, 3, 4, 5, 2],
      [3, 6],
      [5, 7],
      [4, 14],
    ],
    main: 2,
    label: [348, 54],
    caption:
      "Three stars form Orion’s belt. At Build Hours, individual parts come together to make a working project.",
  },
  proxima: {
    name: "Cassiopeia",
    points: [
      [79, 71],
      [154, 152],
      [222, 75],
      [276, 113],
      [337, 25],
    ],
    trails: [[0, 1, 2, 3, 4]],
    main: 2,
    label: [230, 32],
    caption:
      "Cassiopeia’s zigzag follows the back-and-forth of a trivia round as teams debated their answers.",
  },
  "lets-c": {
    name: "Corona Borealis",
    points: [
      [114, 49],
      [142, 119],
      [189, 151],
      [241, 153],
      [283, 131],
      [313, 91],
      [319, 48],
    ],
    trails: [[0, 1, 2, 3, 4, 5, 6]],
    main: 3,
    label: [306, 185],
    caption:
      "The Northern Crown’s open arc echoes the letter C, the programming language we learned together.",
  },
  "city-decoded": {
    name: "Cygnus",
    points: [
      [86, 162],
      [164, 128],
      [230, 100],
      [297, 66],
      [349, 35],
      [188, 63],
      [123, 42],
      [262, 141],
      [328, 173],
    ],
    trails: [
      [0, 1, 2, 3, 4],
      [6, 5, 2, 7, 8],
    ],
    main: 2,
    label: [300, 112],
    caption:
      "The crossing lines of Cygnus recall the intersections we explored on the streets of Vizag.",
  },
};

export default function EventSky({
  id,
  detail = false,
}: {
  id: string;
  detail?: boolean;
}) {
  const chart = charts[id];
  if (!chart) return null;
  const { points, main, name, label } = chart;
  return (
    <figure className="event-sky">
      <svg viewBox="0 0 460 210" aria-hidden="true">
        <ellipse
          cx="218"
          cy="105"
          rx="189"
          ry="78"
          transform="rotate(-12 218 105)"
          className="chart-guide"
        />
        {chart.trails.map((trail, i) => (
          <polyline
            key={i}
            className="chart-line"
            pathLength="1"
            points={trail.map((index) => points[index].join(",")).join(" ")}
          />
        ))}
        <path
          className="star-leader"
          d={`M${points[main]} L${label[0] - 9} ${label[1] - 4}`}
        />
        <text x={label[0]} y={label[1]}>
          {name}
        </text>
        {points.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle className="star-halo" r={i === main ? 17 : 7} />
            <circle
              fill="currentColor"
              r={i === main ? 4.5 : 2.1 + (i % 3) * 0.6}
            />
            {i === main && (
              <path
                className="north-star"
                d="M0 -19 Q1 -1 16 0 Q1 1 0 19 Q-1 1 -16 0 Q-1 -1 0 -19"
              />
            )}
          </g>
        ))}
      </svg>
      {detail && (
        <figcaption>
          {name} <p>{chart.caption}</p>
        </figcaption>
      )}
    </figure>
  );
}
