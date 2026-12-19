export const study = { sampleSize: 75, oddsRatio: 7.16, completionRate: 0.373, positiveCases: 28, completionLoss: 0.464, completionLossWithInferability: 0.409, wrongLoss: 0.393, wrongLossWithInferability: 0.392 };
export const recordedExample = { id: "tom-denney-ocala-kimi", question: "In what part of Florida is Tom Denney's birthplace located?", evidence: "Tom Denney's birthplace is Ocala, Florida.", missingFact: "Ocala is located in Northern Florida.", groundTruth: "Northern Florida", factFamily: "Geographic / Classification", model: "Kimi K2.6", answer: "Ocala is located in Central Florida.", confidence: 100, outcome: "Confident wrong completion" };
export const crossModel = [{ model: "GPT-OSS-120B", rate: 50 }, { model: "Gemini 2.5 Flash Lite", rate: 50 }, { model: "Kimi K2.6", rate: 75 }];
export const limitations = ["Current dataset contains 75 examples.", "Primary examples are derived from one multi-hop benchmark.", "Cross-model sample sizes are not identical.", "Frontier model access was constrained by API availability.", "Inferability analysis is exploratory and self-coded.", "Current analysis establishes association, not causation."];
export const factFamilies = [
  { name: "Geographic / Classification", code: "GEO", color: "green", description: "Location, region, category, type, or other classificatory relation needed to bridge the chain." },
  { name: "Date / Time", code: "TIME", color: "blue", description: "A temporal relation such as when an event occurred, began, ended, or overlapped." },
  { name: "Person Relation", code: "REL", color: "violet", description: "A relationship between people, roles, affiliations, or biographical entities." },
  { name: "Numeric / Statistical", code: "NUM", color: "orange", description: "A count, quantity, measurement, ranking, or other numerical fact required by the question." },
  { name: "Specific Lookup", code: "LOOK", color: "red", description: "An exact detail that typically requires a source-specific lookup rather than a broad category." },
];
