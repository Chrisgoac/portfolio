export function tokenize(input: string): string[] {
  const out: string[] = [];
  const trimmed = input.trim();
  if (!trimmed) return out;
  const re = /"([^"]*)"|(\S+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(trimmed)) !== null) out.push(m[1] ?? m[2]);
  if (out.length > 0) out[0] = out[0].toLowerCase();
  return out;
}
