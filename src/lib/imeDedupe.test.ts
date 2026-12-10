import { describe, expect, it } from 'vitest';
import { ImeDedupe } from './imeDedupe';

describe('ImeDedupe', () => {
  it('確定のあとに同じ文字列が 2 回来たら 2 回目を捨てる', () => {
    const d = new ImeDedupe();
    d.commit('日本語', 0);
    expect(d.accept('日本語', 5)).toBe(true);
    expect(d.accept('日本語', 10)).toBe(false);
  });

  it('確定より先に送られていたら、確定のあとの 1 回目を捨てる', () => {
    const d = new ImeDedupe();
    expect(d.accept('日本語', 0)).toBe(true);
    d.commit('日本語', 20);
    expect(d.accept('日本語', 25)).toBe(false);
  });

  it('1 回だけなら捨てない', () => {
    const d = new ImeDedupe();
    d.commit('漢字', 0);
    expect(d.accept('漢字', 5)).toBe(true);
    expect(d.accept('\r', 50)).toBe(true);
  });

  it('時間が空いたり、間にほかの入力があれば捨てない', () => {
    const d = new ImeDedupe();
    d.commit('あ', 0);
    expect(d.accept('あ', 5)).toBe(true);
    expect(d.accept('あ', 400)).toBe(true);
    d.commit('い', 1000);
    expect(d.accept('い', 1005)).toBe(true);
    expect(d.accept('x', 1010)).toBe(true);
    expect(d.accept('い', 1015)).toBe(true);
  });

  it('同じ文字列を続けて確定しても、それぞれ送る', () => {
    const d = new ImeDedupe();
    d.commit('は', 0);
    expect(d.accept('は', 5)).toBe(true);
    d.commit('は', 800);
    expect(d.accept('は', 805)).toBe(true);
  });

  it('確定がなければ何も捨てない', () => {
    const d = new ImeDedupe();
    expect(d.accept('a', 0)).toBe(true);
    expect(d.accept('a', 1)).toBe(true);
  });
});
