import type { Project } from '../data';

function HandDiagram() {
  const points = [
    [107, 124], [82, 91], [59, 67], [36, 45],
    [106, 95], [104, 57], [104, 26], [105, 9],
    [122, 91], [127, 50], [129, 22], [130, 5],
    [138, 98], [149, 62], [155, 37], [158, 21],
    [151, 111], [169, 87], [181, 72], [191, 61],
    [105, 126],
  ];
  const joints = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [6, 7], [0, 8], [8, 9], [9, 10], [10, 11], [0, 12], [12, 13], [13, 14], [14, 15], [0, 16], [16, 17], [17, 18], [18, 19], [0, 20]];
  return (
    <svg viewBox="0 0 220 170" aria-hidden="true">
      {joints.map(([from, to]) => (
        <line key={`${from}-${to}`} x1={points[from][0]} y1={points[from][1]} x2={points[to][0]} y2={points[to][1]} />
      ))}
      {points.map(([x, y], index) => <circle key={index} cx={x} cy={y} r={index % 4 === 0 ? 3 : 2} />)}
    </svg>
  );
}

function VehicleDiagram() {
  return (
    <svg viewBox="0 0 560 220" aria-hidden="true">
      <path className="lane" d="M0 67H560M0 153H560" />
      <path className="lane-dash" d="M0 110H560" />
      <g className="car car-one" transform="translate(90 79)">
        <rect width="108" height="56" rx="14" />
        <path d="M20 6h64l14 18H9z" />
        <circle cx="23" cy="55" r="7" /><circle cx="83" cy="55" r="7" />
      </g>
      <g className="car car-two" transform="translate(352 79)">
        <rect width="108" height="56" rx="14" />
        <path d="M20 6h64l14 18H9z" />
        <circle cx="23" cy="55" r="7" /><circle cx="83" cy="55" r="7" />
      </g>
      <path className="signal" d="M200 107h141" />
      <circle className="signal-dot" cx="271" cy="107" r="5" />
      <text x="226" y="92">BSM / ALERT</text>
    </svg>
  );
}

function PhoneMock() {
  return (
    <div className="phone-mock" aria-hidden="true">
      <div className="phone-top"><i /><span>POCKIVA</span><b>•••</b></div>
      <p className="phone-eyebrow">GOAL TRACKER</p>
      <strong>Save with intent</strong>
      <div className="phone-divider" />
      <div className="phone-caption"><span>Daily tracking</span><span>LOCAL</span></div>
      <div className="phone-days"><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="phone-button">+ Add today&apos;s saving</div>
    </div>
  );
}

export function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`project-art art-${project.visual}`}>
      {project.visual === 'sign' && (
        <>
          <div className="art-label"><span>LANDMARK INPUT</span><b>21 POINTS</b></div>
          <HandDiagram />
          <div className="art-output"><span>OUTPUT / ML</span><strong>നമസ്കാരം</strong></div>
        </>
      )}
      {project.visual === 'cassie' && (
        <>
          <div className="art-label"><span>SIMULATED V2V</span><b>LIVE SCENARIO</b></div>
          <VehicleDiagram />
          <div className="art-alert"><span className="pulse-dot" /> THREAT SIGNAL · DEMO</div>
        </>
      )}
      {project.visual === 'pockiva' && (
        <>
          <div className="art-label"><span>LOCAL-FIRST</span><b>NO CLOUD REQUIRED</b></div>
          <PhoneMock />
          <div className="art-side-note">SAVED<br />ON DEVICE</div>
        </>
      )}
      <span className="art-index">FIG. {project.id}</span>
    </div>
  );
}
