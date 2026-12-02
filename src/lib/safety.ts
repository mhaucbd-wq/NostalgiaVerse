export const safetyPolicy = {
  childDefaults: {
    profileVisibility: "private",
    memoryVisibility: "private",
    leaderboardOptIn: false,
    publicComments: false,
    directMessages: false,
  },
  upload: {
    maxBytes: 5 * 1024 * 1024,
    allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    maxDimension: 6000,
    requireModeration: true,
    stripExif: true,
  },
  memory: {
    titleMin: 5,
    titleMax: 120,
    storyMin: 80,
    storyMax: 12000,
    requireContributorAgreement: true,
    requireModerationBeforePublic: true,
  },
  moderation: {
    childContentRequiresReview: true,
    reportReasons: [
      "spam",
      "harassment",
      "hate",
      "sexual_content",
      "child_safety",
      "violence",
      "dangerous_activity",
      "personal_information",
      "copyright",
      "misinformation",
      "other",
    ],
    slaHours: {
      childSafety: 4,
      dangerousActivity: 12,
      copyright: 48,
      general: 72,
    },
  },
} as const;

const unsafePatterns = [
  /\b(?:jump|dive)\s+(?:off|from|into)\b/i,
  /\b(?:pen|pencil)\s+(?:fight|war|battle)\b/i,
  /\b(?:kill|hurt|attack| stab)\b/i,
  /\b(?:nude|naked|sexual)\b/i,
];

const privatePatterns = [
  /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/,
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /\b\d+\s+[A-Za-z]+\s+(?:street|st|road|rd|avenue|ave|lane|ln)\b/i,
];

export interface ModerationSignal {
  code: string;
  severity: "review" | "urgent";
  message: string;
}

export function scanSubmission(text: string): ModerationSignal[] {
  const signals: ModerationSignal[] = [];
  if (unsafePatterns.some((pattern) => pattern.test(text))) {
    signals.push({
      code: "unsafe_activity_review",
      severity: "review",
      message:
        "This story may describe an unsafe activity. A moderator will check that it is framed as memory, not a recommendation.",
    });
  }
  if (privatePatterns.some((pattern) => pattern.test(text))) {
    signals.push({
      code: "possible_personal_information",
      severity: "urgent",
      message:
        "Remove phone numbers, email addresses and precise street addresses before submitting.",
    });
  }
  return signals;
}

export function validateMemoryInput(input: {
  title: string;
  story: string;
  contributorAccepted: boolean;
}) {
  const errors: string[] = [];
  const title = input.title.trim();
  const story = input.story.trim();
  if (title.length < safetyPolicy.memory.titleMin) {
    errors.push("Please give your memory a slightly longer title.");
  }
  if (title.length > safetyPolicy.memory.titleMax) {
    errors.push("The title is too long.");
  }
  if (story.length < safetyPolicy.memory.storyMin) {
    errors.push("Please write at least 80 characters so moderators have enough context.");
  }
  if (story.length > safetyPolicy.memory.storyMax) {
    errors.push("The story is too long.");
  }
  if (!input.contributorAccepted) {
    errors.push("Please accept the contributor agreement before submitting.");
  }
  return errors;
}

export function isMinor(ageBand: string) {
  return ageBand === "CHILD" || ageBand === "TEEN";
}