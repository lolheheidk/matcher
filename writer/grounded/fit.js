// One set of rules, used by the page's button and by the agent.
export async function magazines() {
  return (await fetch(new URL("./magazines.json", import.meta.url))).json();
}
export function checkFit(g, type, words) {
  const r = g.types[type];
  if (r === undefined) return `Not a fit: ${g.name} does not list ${type}.`;
  if (r && (words < r[0] || words > r[1]))
    return `Not a fit: ${words} words is outside their limit (${r[0] ? r[0] + " to " : "up to "}${r[1]}).`;
  return `Looks eligible for ${g.name} on type and length. Read their full rules before sending.`;
}
