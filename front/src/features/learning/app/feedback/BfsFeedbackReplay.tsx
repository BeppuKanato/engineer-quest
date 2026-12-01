"use client";

import ReplayIcon from "@mui/icons-material/Replay";
import { Box, Button, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import { bfsDistancesFrom } from "../../bfs/bfsDistances";
import { searchGraphEdges, searchGraphNodes } from "../../graphs/searchGraph";
import { playerTokens } from "../../player/player.tokens";

/**
 * フィードバック区切り3（Feed Back）の証拠図の「再生」（2026-12-01、アルド試作）。
 * BFS の確認問題は全員共通の正本グラフ（searchGraph）上の固定場面なので、
 * フィードバックが指す場面そのものを、アルドの合図で段階的に再生できる。
 * 強み＝「Bを調べ終えたところ」（取り出す順番と末尾へ入れる判断の根拠）、
 * 改善＝「Cを調べたあと」（記録済みをもう一度入れる誤り）と「Fまでの歩数」
 * （最短路の数え直し）。状態と距離は正本データと bfsDistancesFrom から導出し、
 * 文章と矛盾する図は作らない。
 * 他単元にはこの再生は無い（呼び出し側で、場面が無ければ図なし・既存 scene が
 * あれば静止図の段階表示にフォールバックする）。
 */
export const BFS_REPLAY_COURSE_ID = "course-algorithm-breadth-first-search-v1";

const FOCUS = "#2563eb";
const GREEN = "#16a34a";
const ERROR = "#dc2626";
const distances = bfsDistancesFrom("A");
const nodeById = new Map(searchGraphNodes.map((node) => [node.id, node]));

type NodeVisual = "base" | "done" | "queued" | "current";

const NODE_STYLE: Record<NodeVisual, { fill: string; stroke: string; label: string }> = {
  base: { fill: "#ffffff", stroke: "#c3d4ec", label: "#64748b" },
  done: { fill: "#64748b", stroke: "#475569", label: "#ffffff" },
  queued: { fill: "#fef3c7", stroke: "#d97706", label: "#1f2937" },
  current: { fill: "#ffffff", stroke: FOCUS, label: "#1f2937" },
};

/**
 * 再生の歩み。区切りが見えたら startDelay の後に interval 間隔で step を進める。
 * instant（再表示・タップで全表示・動きを減らす設定）では最終状態を即時に出す。
 * 「もう一度再生」は instant 状態でも学習者の明示操作として歩みを再生する。
 */
function useReplaySteps(active: boolean, instant: boolean, maxStep: number, startDelay: number, interval: number) {
  const reduce = useReducedMotion() === true;
  const settled = instant || reduce;
  const [step, setStep] = useState(0);
  const [runId, setRunId] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (settled && runId === 0) {
      setStep(maxStep);
      return;
    }
    setStep(0);
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let s = 1; s <= maxStep; s += 1) {
      timers.push(setTimeout(() => setStep(s), startDelay + interval * s));
    }
    return () => timers.forEach(clearTimeout);
  }, [active, settled, runId, maxStep, startDelay, interval]);
  const replay = useCallback(() => setRunId((id) => id + 1), []);
  return { step: settled && runId === 0 ? maxStep : step, replay, reduce };
}

function GraphSvg({ nodeVisual, badges, strongEdges, errorEdges, children, label }: {
  nodeVisual: (id: string) => NodeVisual;
  badges?: ReadonlySet<string>;
  strongEdges?: ReadonlySet<string>;
  errorEdges?: ReadonlySet<string>;
  children?: ReactNode;
  label: string;
}) {
  return (
    <svg viewBox="0 0 600 300" width="100%" role="img" aria-label={label} style={{ display: "block" }}>
      {searchGraphEdges.map((edge) => {
        const from = nodeById.get(edge.from)!;
        const to = nodeById.get(edge.to)!;
        const strong = strongEdges?.has(edge.id);
        const error = errorEdges?.has(edge.id);
        return (
          <line key={edge.id} x1={from.x} y1={from.y} x2={to.x} y2={to.y}
            stroke={error ? ERROR : strong ? FOCUS : "#c3d4ec"}
            strokeWidth={error || strong ? 6 : 4}
            strokeDasharray={error ? "9 7" : undefined} strokeLinecap="round" />
        );
      })}
      {searchGraphNodes.map((node) => {
        const visual = nodeVisual(node.id);
        const style = NODE_STYLE[visual];
        const distance = distances.get(node.id);
        return (
          <g key={node.id}>
            {visual === "current" && (
              <circle cx={node.x} cy={node.y} r={36} fill="none" stroke={FOCUS} strokeWidth={3} strokeDasharray="6 5" />
            )}
            <circle cx={node.x} cy={node.y} r={27} fill={style.fill} stroke={style.stroke} strokeWidth={3.5} />
            <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="central"
              fontSize={24} fontWeight={800} fill={style.label}>{node.id}</text>
            {badges?.has(node.id) && distance !== undefined && (
              <g>
                <circle cx={node.x + 24} cy={node.y - 24} r={12} fill={GREEN} stroke="#ffffff" strokeWidth={2.5} />
                <text x={node.x + 24} y={node.y - 24} textAnchor="middle" dominantBaseline="central"
                  fontSize={14} fontWeight={800} fill="#ffffff">{distance}</text>
              </g>
            )}
          </g>
        );
      })}
      {children}
    </svg>
  );
}

function ReplayButton({ onReplay }: { onReplay: () => void }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.5 }}>
      <Button variant="text" size="small" startIcon={<ReplayIcon sx={{ fontSize: 18 }} />}
        onClick={onReplay} sx={{ minHeight: 36, fontSize: 14, fontWeight: 700, color: FOCUS }}>
        もう一度再生
      </Button>
    </Box>
  );
}

function FigureCaption({ children }: { children: ReactNode }) {
  return <Typography sx={{ fontSize: 14, lineHeight: 1.7, mt: 1 }}>{children}</Typography>;
}

const fade = (reduce: boolean, show: boolean, delay = 0) => ({
  initial: reduce ? (false as const) : { opacity: 0, y: 8 },
  animate: { opacity: show ? 1 : 0, y: show ? 0 : 8 },
  transition: { duration: reduce ? 0 : 0.3, delay: reduce ? 0 : delay },
});

/**
 * 強みの場面の再生：「Bを調べ終えたところ」。
 * 歩み：土台 → A・Bを調べ終えた（距離バッジ）→ C・D・Eがキューに並ぶ →
 * B→E の辺が灯り、キューの帯（先頭 C＝次に取り出す／末尾 E＝新しく入った）が出る。
 */
export function BfsStrengthReplay({ active, instant, startDelay = 150 }: { active: boolean; instant: boolean; startDelay?: number }) {
  const { step, replay, reduce } = useReplaySteps(active, instant, 3, startDelay, 420);
  const nodeVisual = (id: string): NodeVisual => {
    if (id === "A" || id === "B") return step >= 1 ? "done" : "base";
    return step >= 2 ? "queued" : "base";
  };
  const badges = new Set<string>([
    ...(step >= 1 ? ["A", "B"] : []),
    ...(step >= 2 ? ["C", "D", "E"] : []),
  ]);
  return (
    <Box>
      <GraphSvg nodeVisual={nodeVisual} badges={badges}
        strongEdges={step >= 3 ? new Set(["be"]) : undefined}
        label="幅優先探索のグラフ。AとBを調べ終えたところで、キューにはC、D、Eの順に並び、BからEへ新しく入った場面" />
      <motion.div {...fade(reduce, step >= 3)}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1.5, flexWrap: "wrap" }} aria-hidden={step < 3}>
          <Typography sx={{ fontSize: 14, fontWeight: 800, mr: 0.5 }}>キュー</Typography>
          {["C", "D", "E"].map((id, i) => (
            <Box key={id} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, bgcolor: "#fef3c7", border: "1px solid #d97706", borderRadius: 999, px: 1.5, py: 0.5 }}>
              <Typography sx={{ fontSize: 15, fontWeight: 800 }}>{id}</Typography>
              {i === 0 && <Typography sx={{ fontSize: 13, fontWeight: 700 }}>次に取り出す</Typography>}
              {i === 2 && <Typography sx={{ fontSize: 13, fontWeight: 700 }}>新しく入った</Typography>}
            </Box>
          ))}
        </Box>
      </motion.div>
      <FigureCaption>
        Bを調べ終えたところです。次に取り出すのはキューの先頭 C で、Bから新しく末尾へ入ったのが E です。取り出す順番と、末尾へ入れる判断が合っていた場面です。
      </FigureCaption>
      <ReplayButton onReplay={replay} />
    </Box>
  );
}

/**
 * 改善の場面の再生：左＝「Cを調べたあと」（記録済みの E をもう一度入れる誤り）、
 * 右＝「Fまでの歩数」（最短路 A→C→E→F を1歩ずつ数え直す）。2つの図は同じ歩みで進む。
 */
export function BfsImprovementReplay({ active, instant, startDelay = 150 }: { active: boolean; instant: boolean; startDelay?: number }) {
  const { step, replay, reduce } = useReplaySteps(active, instant, 3, startDelay, 400);
  const leftVisual = (id: string): NodeVisual => {
    if (id === "A" || id === "B" || id === "C") return step >= 1 ? "done" : "base";
    if (id === "E") return step >= 1 ? "queued" : "base";
    return "base";
  };
  const rightVisual = (): NodeVisual => "base";
  const eNode = nodeById.get("E")!;
  const cNode = nodeById.get("C")!;
  const midCE = { x: (cNode.x + eNode.x) / 2, y: (cNode.y + eNode.y) / 2 };
  return (
    <Box>
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontSize: 14, fontWeight: 800, mb: 0.5 }}>Cを調べたあと</Typography>
          <GraphSvg nodeVisual={leftVisual}
            badges={step >= 1 ? new Set(["E"]) : undefined}
            errorEdges={step >= 2 ? new Set(["ce"]) : undefined}
            label="Cを調べたあと、すでに距離が記録済みのEを、もう一度キューに入れようとした場面">
            {step >= 1 && (
              <text x={eNode.x} y={eNode.y + 52} textAnchor="middle" fontSize={19} fontWeight={800}
                fill={playerTokens.text}>記録済み（2歩）</text>
            )}
            {step >= 2 && (
              <g>
                <circle cx={midCE.x} cy={midCE.y} r={15} fill={ERROR} stroke="#ffffff" strokeWidth={2.5} />
                <text x={midCE.x} y={midCE.y} textAnchor="middle" dominantBaseline="central"
                  fontSize={19} fontWeight={900} fill="#ffffff">×</text>
              </g>
            )}
          </GraphSvg>
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontSize: 14, fontWeight: 800, mb: 0.5 }}>Fまでの歩数</Typography>
          <GraphSvg nodeVisual={rightVisual}
            badges={new Set([
              ...(step >= 1 ? ["C"] : []),
              ...(step >= 2 ? ["E"] : []),
              ...(step >= 3 ? ["F"] : []),
            ])}
            strongEdges={new Set([
              ...(step >= 1 ? ["ac"] : []),
              ...(step >= 2 ? ["ce"] : []),
              ...(step >= 3 ? ["ef"] : []),
            ])}
            label="Fまでの最短路はAからC、Eを通って3歩の場面" />
          <motion.div {...fade(reduce, step >= 3)}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1, flexWrap: "wrap" }} aria-hidden={step < 3}>
              <Box sx={{ border: `1.5px solid ${ERROR}`, borderRadius: 999, px: 1.5, py: 0.5 }}>
                <Typography sx={{ fontSize: 14, fontWeight: 700 }}>あなたの答え：2歩</Typography>
              </Box>
              <Typography aria-hidden sx={{ fontSize: 16, fontWeight: 900 }}>→</Typography>
              <Box sx={{ bgcolor: GREEN, borderRadius: 999, px: 1.5, py: 0.5 }}>
                <Typography sx={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>実際は：3歩</Typography>
              </Box>
            </Box>
          </motion.div>
        </Box>
      </Box>
      <FigureCaption>
        左は、記録済みだった E をもう一度キューに入れようとした場面です。右は、Fまでの最短路 A→C→E→F を数え直したもので、実際は3歩でした。
      </FigureCaption>
      <ReplayButton onReplay={replay} />
    </Box>
  );
}
