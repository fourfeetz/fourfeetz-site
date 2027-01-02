export type PetToolKind = "pad" | "food" | "budget";
export type ToolLanguage = "ko" | "en";
export type ToolDestination = "pad-comparison" | "care-preview" | "care-kit" | "food-calculator" | "budget-calculator";

export function petToolNextSteps(kind: PetToolKind, language: ToolLanguage, shoppingInKorea = false): ToolDestination[] {
  const steps: ToolDestination[] = kind === "pad"
    ? ["budget-calculator", "care-preview", "care-kit"]
    : kind === "food"
      ? ["budget-calculator", "care-preview", "care-kit"]
      : ["food-calculator", "care-preview", "care-kit"];
  // Never infer someone's shopping market from page language, currency or IP address.
  if (language === "ko" && shoppingInKorea && (kind === "pad" || kind === "budget")) {
    steps.unshift("pad-comparison");
  }
  return steps;
}

export function nextStepPath(destination: ToolDestination, language: ToolLanguage) {
  const prefix = language === "ko" ? "/ko" : "";
  switch (destination) {
    case "pad-comparison": return prefix + "/store/pet-picks#coupang";
    case "care-preview": return "/downloads/store/pet-care-record-kit-preview-" + language + ".pdf";
    case "care-kit": return prefix + "/store/pet-care-record-kit";
    case "food-calculator": return prefix + "/tools/pet-food-price-calculator";
    case "budget-calculator": return prefix + "/tools/pet-monthly-budget-calculator";
  }
}
