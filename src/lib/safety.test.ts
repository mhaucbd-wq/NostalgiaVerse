import { describe, expect, it } from "vitest";
import {
  isMinor,
  safetyPolicy,
  scanSubmission,
  validateMemoryInput,
} from "./safety";

describe("safety architecture", () => {
  it("uses private, restricted defaults for children", () => {
    expect(safetyPolicy.childDefaults.profileVisibility).toBe("private");
    expect(safetyPolicy.childDefaults.memoryVisibility).toBe("private");
    expect(safetyPolicy.childDefaults.directMessages).toBe(false);
    expect(safetyPolicy.childDefaults.leaderboardOptIn).toBe(false);
    expect(isMinor("CHILD")).toBe(true);
    expect(isMinor("TEEN")).toBe(true);
    expect(isMinor("ADULT")).toBe(false);
  });

  it("requires contributor terms and enough context", () => {
    const errors = validateMemoryInput({
      title: "Tiny",
      story: "Too short",
      contributorAccepted: false,
    });
    expect(errors.length).toBeGreaterThanOrEqual(3);
  });

  it("flags possible personal information for review", () => {
    const signals = scanSubmission(
      "Write to me at child@example.com or visit 123 Example Street.",
    );
    expect(signals.some((signal) => signal.code === "possible_personal_information")).toBe(true);
  });

  it("flags unsafe water and pen-fight framing for moderation", () => {
    expect(
      scanSubmission("We used to jump into the river from the bridge.").some(
        (signal) => signal.code === "unsafe_activity_review",
      ),
    ).toBe(true);
    expect(
      scanSubmission("We had a pen fight on the desk.").some(
        (signal) => signal.code === "unsafe_activity_review",
      ),
    ).toBe(true);
  });
});
