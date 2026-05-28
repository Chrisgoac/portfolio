import { describe, it, expect } from "vitest";
import { runCommand, listVerbs } from "@/scripts/commands";

const ctx = { lang: "es" as const, history: [], projectSlugs: ["yielddb", "biocloudlabs"] };

describe("runCommand", () => {
  it("returns not-found for unknown verb", () => {
    const r = runCommand("flibble", ctx);
    expect(r.kind).toBe("text");
    if (r.kind === "text") expect(r.lines[0].tone).toBe("error");
  });

  it("ignores blank input", () => {
    const r = runCommand("", ctx);
    expect(r.kind).toBe("text");
    if (r.kind === "text") expect(r.lines).toEqual([]);
  });

  it("help returns multi-line help text", () => {
    const r = runCommand("help", ctx);
    if (r.kind !== "text") throw new Error("expected text");
    expect(r.lines.length).toBeGreaterThan(5);
  });

  it("clear emits a clear action", () => {
    const r = runCommand("clear", ctx);
    if (r.kind !== "action") throw new Error("expected action");
    expect(r.actions[0]).toEqual({ type: "clear" });
  });

  it("experience emits scroll action", () => {
    const r = runCommand("experience", ctx);
    if (r.kind !== "action") throw new Error("expected action");
    expect(r.actions).toContainEqual({ type: "scroll", target: "experience" });
  });

  it("open github emits open-url", () => {
    const r = runCommand("open github", ctx);
    if (r.kind !== "action") throw new Error("expected action");
    expect(r.actions[0]).toMatchObject({ type: "open-url" });
  });

  it("theme emits cycle-theme action", () => {
    const r = runCommand("theme", ctx);
    if (r.kind !== "mixed") throw new Error("expected mixed");
    expect(r.actions[0]).toEqual({ type: "cycle-theme" });
  });

  it("cat projects/<slug> emits scroll + render project-detail", () => {
    const r = runCommand("cat projects/yielddb", ctx);
    if (r.kind !== "mixed") throw new Error("expected mixed");
    expect(r.actions).toContainEqual({ type: "scroll", target: "projects" });
    expect(r.actions).toContainEqual({ type: "render", component: "project-detail", props: { project: "yielddb" } });
  });

  it("lang en emits set-lang en", () => {
    const r = runCommand("lang en", ctx);
    if (r.kind !== "mixed") throw new Error("expected mixed");
    expect(r.actions[0]).toEqual({ type: "set-lang", lang: "en" });
  });

  it("rm -rf / emits render panic action", () => {
    const r = runCommand("rm -rf /", ctx);
    if (r.kind !== "mixed") throw new Error("expected mixed");
    expect(r.actions[0]).toMatchObject({ type: "render", component: "panic" });
  });

  it("listVerbs returns a stable verb list", () => {
    const v = listVerbs();
    expect(v).toContain("help");
    expect(v).toContain("experience");
    expect(v).toContain("matrix");
  });
});
