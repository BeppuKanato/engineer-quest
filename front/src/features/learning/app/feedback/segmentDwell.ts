/**
 * フィードバック画面の区切り（セグメント）ごとの滞在時間の集計。
 *
 * 実験の解釈可能性のため、「学習者がどの区切りまで到達し、各区切りに
 * どれだけ滞在したか」を記録する（2026-12-02 所有者決定）。表示には
 * 一切影響しない計測専用の部品で、実験条件にも依存しない。
 *
 * 集計の規則：
 * - 計時はページが見えている間だけ進める（visibilityState が visible）。
 * - 記録は flush のたびに、その区切りの「この閲覧での累計」を送る。
 *   受け側（FeedbackV1Interaction）は作成のみで上書きしないため、
 *   1区切り1レコードに固定せず、(viewId, segment) ごとに最大値を
 *   取れば最終的な滞在時間になる形にしてある（途中の flush が
 *   欠けても、最後の累計が残れば復元できる）。
 * - flush のタイミングは、区切りの切り替わり・タブが隠れたとき・
 *   画面を離れるとき（呼び出し側が flushAll を呼ぶ）。
 */
export type SegmentDwellRecord = {
  viewId: string;
  segment: string;
  segmentIndex: number;
  durationMs: number;
};

type SegmentTotal = { index: number; ms: number; flushedMs: number };

export class SegmentDwellTracker {
  private totals = new Map<string, SegmentTotal>();
  private currentKey: string | null = null;
  private since: number | null = null;

  constructor(
    readonly viewId: string,
    private now: () => number,
    private send: (record: SegmentDwellRecord) => void,
  ) {}

  /** 表示中の区切りが変わったときに呼ぶ。visible でない間は計時しない。 */
  enter(segment: string, segmentIndex: number, visible: boolean) {
    if (this.currentKey === segment) {
      if (visible) {
        if (this.since === null) this.since = this.now();
      } else {
        this.bank();
      }
      return;
    }
    this.bank();
    if (this.currentKey) this.flushSegment(this.currentKey);
    this.currentKey = segment;
    const total = this.totals.get(segment) ?? { index: segmentIndex, ms: 0, flushedMs: 0 };
    total.index = segmentIndex;
    this.totals.set(segment, total);
    this.since = visible ? this.now() : null;
  }

  /** 区切り表示から離れたとき（生成待ち・称賛の段など）に呼ぶ。 */
  leave() {
    this.bank();
    if (this.currentKey) this.flushSegment(this.currentKey);
    this.currentKey = null;
    this.since = null;
  }

  /** ページの可視状態の変化に追随する。隠れたらその時点までを flush する。 */
  setVisible(visible: boolean) {
    if (!visible) {
      this.bank();
      if (this.currentKey) this.flushSegment(this.currentKey);
      return;
    }
    if (this.currentKey && this.since === null) this.since = this.now();
  }

  /** 全区切りの累計を flush する。計時中の区切りは、銀行移しした上で計時を続ける。 */
  flushAll() {
    if (this.currentKey !== null && this.since !== null) {
      const total = this.totals.get(this.currentKey);
      if (total) total.ms += Math.max(0, this.now() - this.since);
      this.since = this.now();
    }
    for (const key of this.totals.keys()) this.flushSegment(key);
  }

  /** 計時中の区間の経過を合計へ移して止める。 */
  private bank() {
    if (this.currentKey === null || this.since === null) return;
    const total = this.totals.get(this.currentKey);
    if (total) total.ms += Math.max(0, this.now() - this.since);
    this.since = null;
  }

  private flushSegment(key: string) {
    const total = this.totals.get(key);
    if (!total || total.ms <= total.flushedMs) return;
    total.flushedMs = total.ms;
    this.send({ viewId: this.viewId, segment: key, segmentIndex: total.index, durationMs: Math.round(total.ms) });
  }
}
