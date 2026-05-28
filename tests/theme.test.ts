import { describe, it, expect, beforeEach } from "vitest";
import { setTheme, getTheme, cycleTheme, initTheme } from "@/scripts/theme";

describe("theme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("defaults to phosphor", () => {
    expect(initTheme()).toBe("phosphor");
    expect(document.documentElement.getAttribute("data-theme")).toBe("phosphor");
  });

  it("setTheme persists and updates DOM", () => {
    setTheme("amber");
    expect(getTheme()).toBe("amber");
    expect(localStorage.getItem("theme")).toBe("amber");
    expect(document.documentElement.getAttribute("data-theme")).toBe("amber");
  });

  it("cycleTheme rotates phosphor -> amber -> ice -> phosphor", () => {
    setTheme("phosphor");
    expect(cycleTheme()).toBe("amber");
    expect(cycleTheme()).toBe("ice");
    expect(cycleTheme()).toBe("phosphor");
  });

  it("initTheme reads stored value", () => {
    localStorage.setItem("theme", "ice");
    expect(initTheme()).toBe("ice");
  });
});
