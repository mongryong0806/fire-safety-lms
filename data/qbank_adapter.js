(function () {
  var raw = window.__FIRE_QBANK_V2_1__;
  if (!raw || typeof raw !== "object") return;
  function adaptRow(q, kind) {
    if (!q || typeof q !== "object") return q;
    var book = q.book || q.bookLabel || q.bookId || "제1권";
    var chapter = q.chapter || q.unit || q.subject || "일반";
    var stem = q.stem || q.question || q.statement || "";
    var out = {
      id: q.id,
      type: kind,
      book: String(book).trim(),
      chapter: String(chapter).trim(),
      stem: String(stem).trim(),
      explanation: String(q.explanation || "").trim(),
      sourceRef: String(q.sourceRef || "").trim()
    };
    if (kind === "mc") {
      out.options = Array.isArray(q.options) ? q.options : (Array.isArray(q.choices) ? q.choices : []);
      out.answer = q.answer;
    } else if (kind === "ox") {
      out.answer = Boolean(q.answer);
    } else if (kind === "s2") {
      out.modelAnswer = String(q.modelAnswer || "").trim();
      out.keywords = Array.isArray(q.keywords) ? q.keywords : [];
    }
    return out;
  }
  window.__FIRE_QBANK_V2_1__ = {
    schema: raw.schema || "FIRE_QBANK_V2_1_ADAPTED",
    counts: raw.counts || null,
    mc: Array.isArray(raw.mc) ? raw.mc.map(function (q) { return adaptRow(q, "mc"); }) : [],
    s2: Array.isArray(raw.s2) ? raw.s2.map(function (q) { return adaptRow(q, "s2"); }) : [],
    ox: Array.isArray(raw.ox) ? raw.ox.map(function (q) { return adaptRow(q, "ox"); }) : []
  };
})();
