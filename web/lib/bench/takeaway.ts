// The one-line takeaway a reply's visual leads with, so the reader gets it in one or two seconds (owner 6 Dec).
// Built only from what the board already says; never invents.
import { barAmount, money, type Board } from "./board";

export function takeaway(b: Board, section: string): string | null {
  switch (section) {
    case "funding_stack": {
      const f = b.funding_stack; if (!f?.instruments.length) return null;
      const cur = f.currency ?? "EUR";
      const covered = f.instruments.reduce((s, i) => s + barAmount(i), 0);
      if (!f.need) return `${f.instruments.length} instruments in play, about ${money(covered, cur)} in total`;
      const open = Math.max(0, f.need.amount - covered);
      return open > 0 ? `${money(covered, cur)} of ${money(f.need.amount, cur)} covered; ${money(open, cur)} still open`
        : `${money(f.need.amount, cur)} need covered (${money(covered, cur)} mapped)`;
    }
    case "routes": {
      const doors = b.routes?.levels.flatMap((l) => l.doors) ?? []; if (!doors.length) return null;
      const open = doors.filter((d) => d.status === "open");
      const shut = doors.filter((d) => d.status === "shut").length;
      if (!open.length) return `No door open yet: ${doors.filter((d) => d.status === "probe").length} to probe${shut ? `, ${shut} shut` : ""}`;
      return `${open.length} open: ${open.slice(0, 2).map((d) => d.name).join("; ")}${open.length > 2 ? "; …" : ""}`;
    }
    case "stakeholders": {
      const p1 = b.stakeholders?.institutions.flatMap((i) => i.units.flatMap((u) => u.roles.filter((r) => r.priority === "P1").map((r) => ({ r, u, i })))) ?? [];
      if (!p1.length) return null;
      const first = p1[0];
      return `Call first: ${first.r.role} (${first.u.name})${p1.length > 1 ? `, and ${p1.length - 1} more` : ""}`;
    }
    case "roadmap": {
      const steps = b.roadmap?.tracks.flatMap((t) => t.steps) ?? []; if (!steps.length) return null;
      const next = steps.find((s) => s.status === "active") ?? steps.find((s) => s.status === "planned");
      return next ? `Next: ${next.label}` : `All ${steps.length} steps done`;
    }
    case "hierarchies": { const h = b.hierarchies?.at(-1); return h ? (h.explains ?? h.title) : null; }
    case "process_maps": { const m = b.process_maps?.at(-1); return m ? (m.explains ?? m.title) : null; }
    case "networks": { const n = b.networks?.at(-1); return n ? (n.explains ?? n.title) : null; }
    case "risks_flags": {
      const r = b.risks_flags ?? []; if (!r.length) return null;
      const breakers = r.filter((x) => x.kind === "deal_breaker");
      return breakers.length ? `${breakers.length} deal-breaker${breakers.length > 1 ? "s" : ""}: ${breakers[0].title}` : `${r.length} flags, none a deal-breaker`;
    }
    default: return null;
  }
}
