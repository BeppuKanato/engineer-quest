/**
 * 重み付きグラフの図。場所を円周上に等間隔に置き、通路を線で引き、
 * 通路の真ん中にコストの数字を置く。path を渡すと、その経路の通路と
 * 場所を青く強調する。出発点とゴールには文字の印を付ける
 * （色だけに頼らないための併記）。
 */
export function WeightedGraphFigure({ nodes, edges, start, goal, path, label }: {
  nodes: readonly string[];
  edges: readonly (readonly [string, string, number])[];
  start: string;
  goal: string;
  /** 強調する経路（場所の並び）。 */
  path?: readonly string[];
  label: string;
}) {
  const size = 300, center = size / 2, radius = 104;
  const position = new Map(nodes.map((node, index) => {
    const angle = (index / Math.max(nodes.length, 1)) * Math.PI * 2 - Math.PI / 2;
    return [node, { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) }] as const;
  }));
  const onPath = new Set(path ?? []);
  const pathEdges = new Set<string>();
  for (let i = 1; i < (path?.length ?? 0); i++) {
    pathEdges.add(`${path![i - 1]}|${path![i]}`);
    pathEdges.add(`${path![i]}|${path![i - 1]}`);
  }
  return <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} style={{ display: "block", width: "100%", height: "100%" }}>
    <rect x="0" y="0" width={size} height={size} fill="#eef4fc" />
    {edges.map(([a, b, w], index) => {
      const pa = position.get(a), pb = position.get(b);
      if (!pa || !pb) return null;
      const active = pathEdges.has(`${a}|${b}`);
      const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2;
      return <g key={index}>
        <line x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={active ? "#2563eb" : "#94a3b8"} strokeWidth={active ? 5 : 3} />
        <rect x={mx - 11} y={my - 10} width="22" height="20" rx="6" fill={active ? "#2563eb" : "#ffffff"} stroke={active ? "#2563eb" : "#94a3b8"} strokeWidth="1.5" />
        <text x={mx} y={my + 5} textAnchor="middle" fontSize="13" fontWeight="900" fill={active ? "#ffffff" : "#111827"}>{w}</text>
      </g>;
    })}
    {nodes.map(node => {
      const p = position.get(node)!;
      const active = onPath.has(node);
      return <g key={node}>
        <circle cx={p.x} cy={p.y} r="21" fill={active ? "#2563eb" : "#ffffff"} stroke={node === start || node === goal ? "#111827" : "#64748b"} strokeWidth={node === start || node === goal ? 3.5 : 2} />
        <text x={p.x} y={p.y + 6} textAnchor="middle" fontSize="17" fontWeight="900" fill={active ? "#ffffff" : "#111827"}>{node}</text>
        {node === start && <text x={p.x} y={p.y - 30} textAnchor="middle" fontSize="12" fontWeight="800" fill="#111827">出発点</text>}
        {node === goal && node !== start && <text x={p.x} y={p.y + 38} textAnchor="middle" fontSize="12" fontWeight="800" fill="#111827">ゴール</text>}
      </g>;
    })}
  </svg>;
}
