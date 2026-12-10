/**
 * ターミナルの入力の記録（日本語入力の不具合を調べるため）
 *
 * キー・変換・input イベントと、pty に送った文字列を直近の分だけメモリーに残す。
 * コマンド「ターミナルの入力の記録をコピー」でクリップボードにコピーする
 */

const MAX = 400;
const lines: string[] = [];
let start = 0;

/** 文字列を、制御文字が見える形にする */
export function show(s: string | null | undefined): string {
  if (s === null || s === undefined) return '-';
  return JSON.stringify(s.length > 40 ? s.slice(0, 40) + '…' : s);
}

export function trace(term: number, kind: string, detail: string) {
  const now = performance.now();
  if (!lines.length) start = now;
  lines.push(`${(now - start).toFixed(1).padStart(9)} [${term}] ${kind} ${detail}`);
  if (lines.length > MAX) lines.splice(0, lines.length - MAX);
}

export function traceText(): string {
  return lines.join('\n');
}
