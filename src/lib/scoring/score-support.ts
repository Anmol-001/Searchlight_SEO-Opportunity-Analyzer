// 80% of the opportunity score (keyword, current-ranking, SERP and
// competitive-gap components) is derived from collected search results.
// Without any, the number describes missing data rather than the website's
// opportunity, so reports and history show it as "not scored" instead.
export function isScoreSupported(searchQueriesAvailable: number) {
  return searchQueriesAvailable > 0;
}

export const UNSCORED_REASON =
  "No search results were collected, and most of the score depends on them.";
