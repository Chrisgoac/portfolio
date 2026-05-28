export class History {
  private items: string[] = [];
  private cursor: number;
  constructor(private max = 100) { this.cursor = -1; }

  push(raw: string): void {
    const s = raw.trim();
    if (!s) return;
    if (this.items[this.items.length - 1] === s) return;
    this.items.push(s);
    if (this.items.length > this.max) this.items.shift();
    this.cursor = this.items.length;
  }
  all(): string[] { return [...this.items]; }
  prev(): string | null {
    if (this.items.length === 0) return null;
    if (this.cursor > 0) this.cursor--;
    return this.items[this.cursor] ?? null;
  }
  next(): string | null {
    if (this.cursor >= this.items.length - 1) {
      this.cursor = this.items.length;
      return null;
    }
    this.cursor++;
    return this.items[this.cursor];
  }
  resetCursor(): void { this.cursor = this.items.length; }
}
