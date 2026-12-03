import { motion, useReducedMotion } from "framer-motion";

/**
 * テストの入力グラフを描く小さな図。場所を円周上に等間隔に置き、
 * つながりを線で引く。distances を渡すと、各場所に距離のバッジを付け、
 * animate のときは距離の順に場所が色づく（幅優先探索の広がり方）。
 * treasures / startRobot は深さ優先探索フェーズ7用の任意マーカーで、
 * 渡さない単元（幅優先探索など）の描画は従来どおりになる。宝箱の形と色は
 * フェーズ1の図（DfsMotivationCanvas）、ロボットの形は単元ストーリー図
 * （UnitStoryFigure の Robot）に揃える。
 * startPackage は幅優先探索用：ミッション（倉庫から荷物を届ける）の主役で
 * ある配達ロボットと小包を出発点に描く（2026-12-03 所有者レビュー C5）。
 */
export function GraphFigure({ nodes, edges, start, distances, animate = false, label, treasures, startRobot = false, startPackage = false }: {
  nodes: readonly string[];
  edges: readonly (readonly [string, string])[];
  start: string;
  distances?: Readonly<Record<string, number>>;
  animate?: boolean;
  label: string;
  /** 宝のある場所。渡すと、各場所の上に宝箱を描く。 */
  treasures?: readonly string[];
  /** 出発点にロボットを描く（「出発点」の文字ラベルの代わりになる）。 */
  startRobot?: boolean;
  /** 出発点のロボットの脇に小包を描く（配達ミッションの要素）。 */
  startPackage?: boolean;
}) {
  const reduce = useReducedMotion();
  const size = 300, center = size / 2, radius = 104;
  const position = new Map(nodes.map((node, index) => {
    const angle = (index / Math.max(nodes.length, 1)) * Math.PI * 2 - Math.PI / 2;
    return [node, { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) }] as const;
  }));
  return <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} style={{ display: "block", width: "100%", height: "100%" }}>
    <rect x="0" y="0" width={size} height={size} fill="#eef4fc" />
    {edges.map(([a, b], index) => {
      const pa = position.get(a), pb = position.get(b);
      if (!pa || !pb) return null;
      return <line key={index} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke="#94a3b8" strokeWidth="3" />;
    })}
    {nodes.map(node => {
      const p = position.get(node)!;
      const distance = distances?.[node];
      const lit = distance !== undefined && distance >= 0;
      const delay = animate && !reduce && lit ? 0.3 + distance * 0.45 : 0;
      return <motion.g key={node}
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay }}>
        <motion.circle cx={p.x} cy={p.y} r="21"
          initial={false}
          animate={{ fill: lit ? "#2563eb" : "#ffffff", stroke: node === start ? "#111827" : "#64748b" }}
          transition={{ duration: 0.35, delay }} strokeWidth={node === start ? 3.5 : 2} />
        <motion.text x={p.x} y={p.y + 6} textAnchor="middle" fontSize="17" fontWeight="900"
          initial={false} animate={{ fill: lit ? "#ffffff" : "#111827" }} transition={{ duration: 0.35, delay }}>
          {node}
        </motion.text>
        {distance !== undefined && <g>
          <rect x={p.x + 10} y={p.y + 8} width="26" height="20" rx="6" fill={lit ? "#16a34a" : "#64748b"} />
          <text x={p.x + 23} y={p.y + 23} textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">{distance}</text>
        </g>}
        {node === start && !startRobot && <text x={p.x} y={p.y - 30} textAnchor="middle" fontSize="12" fontWeight="800" fill="#111827">出発点</text>}
        {node === start && startRobot && <g role="img" aria-label="ロボット（出発点）" data-robot-start={node}
          transform={`translate(${p.x - 11.8} ${p.y - 26}) scale(0.62)`}>
          <line x1="18" y1="-7" x2="18" y2="-19" stroke="#2563eb" strokeWidth="3" />
          <circle cx="18" cy="-20" r="4" fill="#2563eb" />
          <rect width="38" height="32" rx="8" fill="#2563eb" />
          <rect x="6" y="5" width="26" height="17" rx="4" fill="#dbeafe" />
          <circle cx="13" cy="12" r="2.5" fill="#334155" />
          <circle cx="25" cy="12" r="2.5" fill="#334155" />
          <path d="M13 19 Q19 15 25 19" stroke="#334155" fill="none" strokeWidth="2" />
        </g>}
        {node === start && startPackage && <g role="img" aria-label="小包" data-package-start={node}
          transform={`translate(${p.x + 17} ${p.y + 13}) scale(0.6)`}>
          <rect x="-13" y="-10" width="26" height="20" rx="2" fill="#f2c14e" stroke="#111827" strokeWidth="2.5" />
          <line x1="0" y1="-10" x2="0" y2="10" stroke="#111827" strokeWidth="2" />
          <line x1="-13" y1="0" x2="13" y2="0" stroke="#111827" strokeWidth="2" />
        </g>}
        {treasures?.includes(node) && <g role="img" aria-label="宝" data-treasure-place={node}
          transform={node === start && startRobot
            ? `translate(${p.x + 30} ${p.y - 24}) scale(0.6)`
            : `translate(${p.x} ${p.y - 29}) scale(0.6)`}>
          <path d="M-18 0V-12Q0-25 18-12V0ZM-18 0H18V18H-18Z" fill="#f5e7c1" stroke="#111827" strokeWidth="3.2" />
          <rect x="-4" y="-3" width="8" height="9" fill="#2563eb" />
        </g>}
      </motion.g>;
    })}
  </svg>;
}

/** テストデータ（inputText）から図の材料を取り出す。 */
export function graphFromInput(inputText: string): { nodes: string[]; edges: [string, string][]; start: string } {
  const lines = inputText.split("\n").map(line => line.split(/\s+/u).filter(Boolean)).filter(parts => parts.length > 0);
  const start = lines[0]?.[0] ?? "A";
  const edges = lines.slice(1).filter(parts => parts.length >= 2).map(parts => [parts[0], parts[1]] as [string, string]);
  const nodeSet = new Set<string>([start]);
  for (const [a, b] of edges) { nodeSet.add(a); nodeSet.add(b); }
  return { nodes: [...nodeSet].sort(), edges, start };
}

export function distancesRecord(nodes: readonly string[], expected: readonly number[]): Record<string, number> {
  return Object.fromEntries(nodes.map((node, index) => [node, expected[index]]));
}
