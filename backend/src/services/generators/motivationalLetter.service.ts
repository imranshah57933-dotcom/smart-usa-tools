import { sanitizeString } from "../../utils/math";
import type { z } from "zod";
import type { motivationalLetterSchema } from "../../schemas/generator.schemas";

type Input = z.infer<typeof motivationalLetterSchema>;

export function generateMotivationalLetter(input: Input) {
  const name = sanitizeString(input.fullName, 100);
  const institution = sanitizeString(input.institutionName, 200);
  const purpose = sanitizeString(input.purpose, 200);
  const background = sanitizeString(input.background, 2000);
  const goals = sanitizeString(input.goals, 2000);

  const greeting =
    input.tone === "formal" ? "Dear Admissions Committee," : "Dear Review Committee,";
  const closing =
    input.tone === "enthusiastic" ? "With great enthusiasm," : "Respectfully,";

  const letter = `${greeting}

I am writing regarding my ${purpose} for ${institution}. This opportunity is an important step toward achieving my personal and professional goals.

${background}

${goals}

I am committed to bringing dedication, curiosity, and a strong work ethic to this opportunity. Thank you for considering my application.

${closing}
${name}`;

  return { letter };
}
