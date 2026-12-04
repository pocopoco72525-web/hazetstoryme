const STOP_WORDS_ID = new Set(["yang","dan","di","ke","dari","pada","untuk","dengan","adalah","ini","itu","atau","jika","kamu","kita","tidak","bisa","dalam","akan","bagaimana","mengapa","kenapa","apa","saat","ketika","secara","lebih","sangat","ternyata","bukan","hanya","seperti","karena","dapat","membuat","menjadi","tanpa","masih","selalu","justru","padahal","sebuah","para","oleh","bagi","tentang","antara","sudah","belum","saja","pun","juga","lagi","setiap","semua","seluruh"]);
const TITLE_FRAMING_WORDS = new Set(["rahasia","fakta","tersembunyi","balik","alasan","ilmiah","penjelasan","cara","kerja","alami","mengejutkan","jarang","dibahas","diketahui","sebenarnya","terjadi","bayangkan","skenario","ekstrem","detik","demi","dunia","berubah","total","konsekuensi","tak","terduga","simulasi","nyata","seandainya","mulai","hari","tiba","misteri","sehari","cerita","kisah","mengungkap","membongkar","kenyataan","realitas","baru","perspektif","sudut","pandang","mendalam","eksplorasi","lengkap","analisis","bertahap","sorotan","khusus","kajian","tinjauan","kritis","jejak","peristiwa","rangkaian","dampak","kupas","tuntas","skala"]);

function extractConceptTokens(text, extraStopWords = null) {
    if (!text)
      return /* @__PURE__ */ new Set();
    const words = text.toLowerCase().replace(/[^a-z0-9\u00C0-\u024F\s]/g, " ").split(/\s+/).filter(
      (w) => w.length > 2 && !STOP_WORDS_ID.has(w) && (!extraStopWords || !extraStopWords.has(w))
    );
    return new Set(words);
  }

function computeTokenOverlapMetrics(setA, setB) {
    if (!setA || !setB || setA.size === 0 || setB.size === 0) {
      return { jaccard: 0, overlapCoeff: 0, sharedCount: 0 };
    }
    let sharedCount = 0;
    setA.forEach((token) => {
      if (setB.has(token))
        sharedCount++;
    });
    const unionSize = (/* @__PURE__ */ new Set([...setA, ...setB])).size;
    const minSize = Math.min(setA.size, setB.size);
    return {
      jaccard: sharedCount / unionSize,
      overlapCoeff: sharedCount / minSize,
      sharedCount
    };
  }

function buildConceptSemanticProfile(item) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const titleMeaningTokens = extractConceptTokens(item.title || "", TITLE_FRAMING_WORDS);
    const premiseTokens = extractConceptTokens(item.premise || ((_a = item.idea) == null ? void 0 : _a.premise) || "");
    const phenomenonText = [
      item.phenomenon || "",
      item.objectSubject || "",
      item.coreCause || "",
      ((_b = item.idea) == null ? void 0 : _b.phenomenon) || "",
      ((_c = item.idea) == null ? void 0 : _c.coreCause) || ""
    ].join(" ");
    const phenomenonTokens = phenomenonText.trim().length > 0 ? extractConceptTokens(phenomenonText, TITLE_FRAMING_WORDS) : titleMeaningTokens;
    const angleConflictTokens = extractConceptTokens(
      [
        item.anglePerspective || "",
        item.conflictTension || "",
        ((_d = item.idea) == null ? void 0 : _d.anglePerspective) || "",
        ((_e = item.idea) == null ? void 0 : _e.conflictTension) || ""
      ].join(" ")
    );
    const storyArcTokens = extractConceptTokens(
      [
        item.storyArc || "",
        item.overview || ((_f = item.idea) == null ? void 0 : _f.overview) || "",
        item.coreInsight || ((_g = item.idea) == null ? void 0 : _g.coreInsight) || ""
      ].join(" ")
    );
    return {
      phenomenonKey: item.phenomenonKey || item.blueprintId || ((_h = item.idea) == null ? void 0 : _h.blueprintId) || "",
      titleMeaningTokens,
      premiseTokens,
      phenomenonTokens,
      angleConflictTokens,
      storyArcTokens
    };
  }

function isConceptSubstantiallyDuplicate(candidate, existingItem) {
    if (!candidate || !existingItem)
      return false;
    const profA = buildConceptSemanticProfile(candidate);
    const profB = buildConceptSemanticProfile(existingItem);
    if (profA.phenomenonKey && profB.phenomenonKey && profA.phenomenonKey === profB.phenomenonKey) {
      return true;
    }
    const phenomSim = computeTokenOverlapMetrics(profA.phenomenonTokens, profB.phenomenonTokens);
    if (phenomSim.overlapCoeff >= 0.38 || phenomSim.jaccard >= 0.28) {
      return true;
    }
    const titleSim = computeTokenOverlapMetrics(profA.titleMeaningTokens, profB.titleMeaningTokens);
    if (titleSim.overlapCoeff >= 0.45 || titleSim.jaccard >= 0.34) {
      return true;
    }
    const premiseSim = computeTokenOverlapMetrics(profA.premiseTokens, profB.premiseTokens);
    if (premiseSim.overlapCoeff >= 0.42 || premiseSim.jaccard >= 0.3) {
      return true;
    }
    const conflictSim = computeTokenOverlapMetrics(
      profA.angleConflictTokens,
      profB.angleConflictTokens
    );
    const arcSim = computeTokenOverlapMetrics(profA.storyArcTokens, profB.storyArcTokens);
    const weightedComposite = 0.26 * phenomSim.overlapCoeff + 0.26 * titleSim.overlapCoeff + 0.24 * premiseSim.overlapCoeff + 0.12 * conflictSim.overlapCoeff + 0.12 * arcSim.overlapCoeff;
    return weightedComposite >= 0.34;
  }

function isIdeaTooSimilarToHistory(candidate, historyList) {
    return historyList.some((existing) => isConceptSubstantiallyDuplicate(candidate, existing));
  }
