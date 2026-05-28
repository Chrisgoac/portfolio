import { describe, it, expect, beforeEach, vi } from "vitest";
import { detectLang, setLang, getLang, onLangChange } from "@/scripts/i18n";

describe("i18n", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = "";
  });

  it("detects es from navigator language", () => {
    Object.defineProperty(navigator, "language", { value: "es-ES", configurable: true });
    expect(detectLang()).toBe("es");
  });

  it("falls back to es when language is unknown", () => {
    Object.defineProperty(navigator, "language", { value: "fr-FR", configurable: true });
    expect(detectLang()).toBe("es");
  });

  it("detects en for english navigators", () => {
    Object.defineProperty(navigator, "language", { value: "en-US", configurable: true });
    expect(detectLang()).toBe("en");
  });

  it("prefers stored lang over navigator", () => {
    localStorage.setItem("lang", "en");
    Object.defineProperty(navigator, "language", { value: "es-ES", configurable: true });
    expect(detectLang()).toBe("en");
  });

  it("setLang updates html lang attribute and persists", () => {
    setLang("en");
    expect(getLang()).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("lang")).toBe("en");
  });

  it("onLangChange fires subscribers", () => {
    const spy = vi.fn();
    onLangChange(spy);
    setLang("en");
    expect(spy).toHaveBeenCalledWith("en");
  });
});
