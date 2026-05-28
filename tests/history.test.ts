import { describe, it, expect, beforeEach } from "vitest";
import { History } from "@/scripts/history";

describe("History", () => {
  let h: History;
  beforeEach(() => { h = new History(5); });

  it("pushes entries", () => {
    h.push("a"); h.push("b");
    expect(h.all()).toEqual(["a", "b"]);
  });

  it("does not push empty or duplicate consecutive", () => {
    h.push(""); h.push("a"); h.push("a"); h.push("  "); h.push("b");
    expect(h.all()).toEqual(["a", "b"]);
  });

  it("enforces max size", () => {
    ["1", "2", "3", "4", "5", "6"].forEach((x) => h.push(x));
    expect(h.all()).toEqual(["2", "3", "4", "5", "6"]);
  });

  it("navigates back/forward with prev/next", () => {
    ["a", "b", "c"].forEach((x) => h.push(x));
    expect(h.prev()).toBe("c");
    expect(h.prev()).toBe("b");
    expect(h.prev()).toBe("a");
    expect(h.prev()).toBe("a"); // clamped
    expect(h.next()).toBe("b");
    expect(h.next()).toBe("c");
    expect(h.next()).toBeNull();    // past newest
  });

  it("resetCursor jumps back to bottom", () => {
    ["a", "b"].forEach((x) => h.push(x));
    h.prev(); h.resetCursor();
    expect(h.next()).toBeNull();
  });
});
