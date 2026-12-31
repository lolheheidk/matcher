import { magazines, checkFit } from "./fit.js";

export function registerActions(actions) {
  actions.register({
    name: "check_fit",
    description: "Check a piece's type and word count against every magazine listed on this page.",
    effect: "read",
    inputSchema: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["poem", "flash fiction", "short story", "essay", "research paper"] },
        words: { type: "integer", minimum: 1 },
      },
      required: ["type", "words"],
      additionalProperties: false,
    },
    execute: async ({ type, words }) => ({
      ok: true,
      results: (await magazines()).map((g) => ({ magazine: g.name, verdict: checkFit(g, type, words), note: g.note, url: g.url, checked: g.checked })),
    }),
  });
}
