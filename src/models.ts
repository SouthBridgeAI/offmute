// New simplified model options
export const SIMPLE_MODELS = {
  pro: {
    description: "gemini-2.5-pro",
    transcription: "gemini-2.5-pro",
    report: "gemini-2.5-pro",
    label: "Gemini 2.5 Pro",
  },
  flash: {
    description: "gemini-2.5-flash",
    transcription: "gemini-2.5-flash",
    report: "gemini-2.5-flash",
    label: "Gemini 2.5 Flash",
  },
  "flash-lite": {
    description: "gemini-2.5-flash-lite",
    transcription: "gemini-2.5-flash-lite",
    report: "gemini-2.5-flash-lite",
    label: "Gemini 2.5 Flash Lite",
  },
  "3": {
    description: "gemini-3-pro-preview",
    transcription: "gemini-3-pro-preview",
    report: "gemini-3-pro-preview",
    label: "Gemini 3 Pro Preview",
  },
  "3-flash": {
    description: "gemini-3-flash-preview",
    transcription: "gemini-3-flash-preview",
    report: "gemini-3-flash-preview",
    label: "Gemini 3 Flash Preview",
  },
  "3.1": {
    description: "gemini-3.1-pro-preview",
    transcription: "gemini-3.1-pro-preview",
    report: "gemini-3.1-pro-preview",
    label: "Gemini 3.1 Pro Preview",
  },
} as const;

// Legacy tiers for backward compatibility
export const MODEL_TIERS = {
  first: {
    ...SIMPLE_MODELS.pro,
    label: "First Tier (Pro models)",
  },
  business: {
    ...SIMPLE_MODELS.pro,
    transcription: SIMPLE_MODELS.flash.transcription,
    label: "Business Tier (Pro for description and report, Flash for transcription)",
  },
  economy: {
    ...SIMPLE_MODELS.flash,
    label: "Economy Tier (Flash models)",
  },
  budget: {
    ...SIMPLE_MODELS["flash-lite"],
    description: SIMPLE_MODELS.flash.description,
    label: "Budget Tier (Flash for description, Flash Lite for transcription and report)",
  },
  experimental: {
    description: "gemini-2.5-pro-preview-03-25",
    transcription: "gemini-2.5-pro-preview-03-25",
    report: "gemini-2.5-pro-preview-03-25",
    label: "Experimental Tier (Gemini 2.5 Pro Preview)",
  },
  experimentalBudget: {
    description: "gemini-2.5-flash-preview-04-17",
    transcription: "gemini-2.5-flash-preview-04-17",
    report: "gemini-2.5-flash-preview-04-17",
    label: "Experimental Budget Tier (Gemini 2.5 Flash Preview)",
  },
  "3-preview": {
    description: "gemini-3-pro-preview",
    transcription: "gemini-3-pro-preview",
    report: "gemini-3-pro-preview",
    label: "3 Preview Tier (Gemini 3 Pro Preview)",
  },
  "3-flash-preview": {
    description: "gemini-3-flash-preview",
    transcription: "gemini-3-flash-preview",
    report: "gemini-3-flash-preview",
    label: "3 Flash Preview Tier (Gemini 3 Flash Preview)",
  },
  "3.1-pro-preview": {
    description: "gemini-3.1-pro-preview",
    transcription: "gemini-3.1-pro-preview",
    report: "gemini-3.1-pro-preview",
    label: "3.1 Pro Preview Tier (Gemini 3.1 Pro Preview)",
  },
} as const;

// Combined model configurations
export const ALL_MODELS = { ...SIMPLE_MODELS, ...MODEL_TIERS } as const;
