/**
 * 日本語入力（IME）で確定した文字列が、ターミナルに二重に送られるのを防ぐ
 *
 * Windows の WebView2 では、ほかのウィンドウから戻ったあとなどに、確定した文字列が
 * xterm.js の 2 つの経路（変換の確定と、ふつうの文字の入力）から 1 回ずつ送られることがある。
 * 確定の直後に同じ文字列がもう一度送られてきたら捨てる。
 */

/** 確定のあと、二重の送信を待つ時間（ms） */
const WINDOW = 300;
/** 確定より前に送られたものを「確定した文字列を送った」とみなす時間（ms） */
const BEFORE = 100;

export class ImeDedupe {
  private last: { data: string; time: number } | null = null;
  private pending: { data: string; until: number; sent: boolean } | null = null;

  /** 変換を確定した（compositionend） */
  commit(data: string, now: number) {
    if (!data) return;
    const sent = !!this.last && this.last.data === data && now - this.last.time <= BEFORE;
    this.pending = { data, until: now + WINDOW, sent };
  }

  /** 送ってよいか。false なら確定した文字列の二重の送信なので捨てる */
  accept(data: string, now: number): boolean {
    const p = this.pending;
    if (p && (now > p.until || data !== p.data)) this.pending = null;
    else if (p) {
      if (p.sent) {
        this.pending = null;
        return false;
      }
      p.sent = true;
    }
    this.last = { data, time: now };
    return true;
  }
}
