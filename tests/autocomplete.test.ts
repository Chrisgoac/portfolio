import { describe, it, expect } from "vitest";
import { complete } from "@/scripts/autocomplete";

const verbs = ["help", "whoami", "experience", "projects", "skills", "about", "contact", "clear", "history", "open", "theme", "lang", "hire"];

describe("complete", () => {
  it("returns matching verb when prefix is unique", () => {
    expect(complete("hel", { verbs, projectSlugs: [] })).toEqual({ replacement: "help", suggestions: ["help"] });
  });
  it("returns common prefix when multiple match", () => {
    expect(complete("h", { verbs, projectSlugs: [] })).toEqual({ replacement: "h", suggestions: ["help", "history", "hire"] });
  });
  it("completes `open ` arguments", () => {
    const r = complete("open g", { verbs, projectSlugs: [] });
    expect(r.suggestions).toContain("github");
  });
  it("completes `cat projects/<slug>`", () => {
    const r = complete("cat projects/y", { verbs, projectSlugs: ["yielddb", "biocloudlabs"] });
    expect(r.replacement).toBe("cat projects/yielddb");
  });
  it("returns empty on blank", () => {
    expect(complete("", { verbs, projectSlugs: [] })).toEqual({ replacement: "", suggestions: [] });
  });
});
