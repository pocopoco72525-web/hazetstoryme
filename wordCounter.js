export const STAGE_KEYS = ["pancingan","bayanganmu","penjelasan","ternyata","lemparBalik"];

function countWordsInText(text) {
    if (!text || typeof text !== "string")
      return 0;
    const normalized = text.replace(/[\r\n\t]+/g, " ").trim();
    if (!normalized)
      return 0;
    return normalized.split(/\s+/).filter((token) => /[a-zA-Z0-9\u00C0-\u024F]/.test(token)).length;
  }

function countSpokenWords(stages) {
    if (!stages)
      return 0;
    return STAGE_KEYS.reduce((sum, key) => sum + countWordsInText(stages[key] || ""), 0);
  }
