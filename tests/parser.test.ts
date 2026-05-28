import { describe, it, expect } from "vitest";
import { tokenize } from "@/scripts/parser";

describe("tokenize", () => {
  it("splits on whitespace", () => {
    expect(tokenize("ls projects")).toEqual(["ls", "projects"]);
  });
  it("collapses multiple spaces", () => {
    expect(tokenize("  cat   about.md  ")).toEqual(["cat", "about.md"]);
  });
  it("returns empty array for blank input", () => {
    expect(tokenize("   ")).toEqual([]);
  });
  it("lowercases the verb only", () => {
    expect(tokenize("OPEN GitHub")).toEqual(["open", "GitHub"]);
  });
  it("treats quoted args as one token", () => {
    expect(tokenize('echo "hello world"')).toEqual(["echo", "hello world"]);
  });
});
