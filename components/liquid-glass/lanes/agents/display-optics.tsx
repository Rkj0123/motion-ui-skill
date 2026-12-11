import "./display-optics.css";

export function OrbRim({ state }: { state: string }) {
  return <span aria-hidden="true" data-orb-rim={state} />;
}

export function StreamEdges() {
  return <span aria-hidden="true" data-stream-edges=""><i /><i /></span>;
}
