"use client";
// The live map under a running reply (owner 7 Dec: "show the diagram being built in real time"). Each map lookup
// Wincent makes adds the bodies it found, top down, and then the people in post; what is still being looked up
// pulses at the bottom. Every row opens that body in the Home map.
import { mapRows, type LiveMap } from "@/lib/bench/livemap";

const KIND: Record<string, string> = { ministry: "Ministry", department: "Department", directorate: "Directorate", division: "Division", unit: "Unit", committee: "Committee", institution: "Institution", regional_body: "Regional body", agency: "Agency", body: "Body" };
const marketOf = (key: string) => key.split(".")[0].toUpperCase();

export function LiveMapView({ map, running }: { map: LiveMap; running: boolean }) {
  const rows = mapRows(map);
  if (!rows.length && !map.pending.length) return null;
  const recent = new Set(map.order.slice(-3));
  const people = map.people.length;
  const body = (
    <div className="bench-livemap__tree" aria-live="polite">
      {rows.map(({ node, depth }) => {
        const here = map.people.filter((p) => p.unit_key === node.key);
        return (
          <div key={node.key} className="bench-livemap__row" style={{ paddingLeft: `${depth * 1.1}rem` }} data-new={running && recent.has(node.key) || undefined} data-match={node.match || undefined}>
            <a href={`/bench#/home?node=${encodeURIComponent(node.key)}&m=${marketOf(node.key)}`} target="_blank" rel="noopener" title="Open in the map">
              {depth > 0 && <span className="bench-livemap__elbow">└</span>}
              <span className="bench-livemap__kind">{KIND[node.kind] ?? node.kind.replace(/_/g, " ")}</span>
              <span className="bench-livemap__name">{node.name}</span>
            </a>
            {here.map((p) => <p key={p.holder} className="bench-livemap__person" style={{ paddingLeft: `${depth * 1.1 + 1.2}rem` }}><b>{p.holder}</b>, {p.role}</p>)}
          </div>
        );
      })}
      {running && map.pending.map((p) => <p key={p.id} className="bench-livemap__pending">{p.label}…</p>)}
    </div>
  );
  const head = `${rows.length} bodies and units${people ? `, ${people} people in post` : ""}`;
  return running ? (
    <section className="bench-livemap" data-running>
      <p className="bench-livemap__head">Building the map · {head}</p>
      {body}
    </section>
  ) : (
    <details className="bench-livemap">
      <summary className="bench-livemap__head">What Wincent looked up · {head}</summary>
      {body}
    </details>
  );
}
