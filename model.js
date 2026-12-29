const documents = [
  ["Step-free entrance map", true],
  ["Catering invoices", false],
  ["Wheelchair seating plan", true],
  ["Speaker biographies", false],
  ["Volunteer shifts", false],
  ["Live captioning guide", true],
  ["Workshop poster", false],
];
function evaluate(labels, k) {
  if (
    !Number.isInteger(k) ||
    k < 1 ||
    k > labels.length ||
    !labels.every((label) => typeof label === "boolean")
  )
    throw new RangeError("Choose a valid cutoff and mark relevance with true or false.");
  const hits = labels.slice(0, k).filter(Boolean).length;
  const relevant = labels.filter(Boolean).length;
  const missed = labels.flatMap((label, index) => (label && index >= k ? [index + 1] : []));
  return { hits, relevant, missed, precision: hits / k, recall: relevant ? hits / relevant : null };
}
if (typeof module !== "undefined") module.exports = { evaluate, documents };
