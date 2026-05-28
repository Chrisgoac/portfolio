export type CompleteCtx = { verbs: string[]; projectSlugs: string[] };
export type CompleteResult = { replacement: string; suggestions: string[] };

const OPEN_TARGETS = ["github", "linkedin", "cv"];

function commonPrefix(strs: string[]): string {
  if (strs.length === 0) return "";
  let p = strs[0];
  for (const s of strs.slice(1)) {
    while (!s.startsWith(p)) p = p.slice(0, -1);
  }
  return p;
}

export function complete(input: string, ctx: CompleteCtx): CompleteResult {
  if (!input.trim()) return { replacement: "", suggestions: [] };
  const m = /^cat\s+projects\/(\S*)$/.exec(input);
  if (m) {
    const matches = ctx.projectSlugs.filter((s) => s.startsWith(m[1]));
    if (matches.length === 1) return { replacement: `cat projects/${matches[0]}`, suggestions: matches };
    return { replacement: `cat projects/${commonPrefix(matches)}`, suggestions: matches };
  }
  const openM = /^open\s+(\S*)$/.exec(input);
  if (openM) {
    const matches = OPEN_TARGETS.filter((t) => t.startsWith(openM[1]));
    if (matches.length === 1) return { replacement: `open ${matches[0]}`, suggestions: matches };
    return { replacement: `open ${commonPrefix(matches)}`, suggestions: matches };
  }
  const verbMatches = ctx.verbs.filter((v) => v.startsWith(input));
  if (verbMatches.length === 1) return { replacement: verbMatches[0], suggestions: verbMatches };
  return { replacement: commonPrefix(verbMatches) || input, suggestions: verbMatches };
}
