import { sanitizeString } from "../../utils/math";
import type { z } from "zod";
import type { coverLetterSchema } from "../../schemas/generator.schemas";

type Input = z.infer<typeof coverLetterSchema>;

export function generateCoverLetter(input: Input) {
  const name = sanitizeString(input.fullName, 100);
  const jobTitle = sanitizeString(input.jobTitle, 200);
  const company = sanitizeString(input.companyName, 200);
  const skills = input.skills.map((s) => sanitizeString(s, 100)).join(", ");

  const greeting =
    input.tone === "formal" ? "Dear Hiring Manager," : "Hello,";
  const closing =
    input.tone === "enthusiastic" ? "Excited to connect," : "Sincerely,";

  const letter = `${greeting}

I am writing to express my interest in the ${jobTitle} position at ${company}. As a ${input.experienceLevel} candidate, I believe my skills and motivation align well with your team's needs.

My key skills include ${skills}. I am eager to contribute to ${company} and grow in this role.

I would welcome the opportunity to discuss how my background can support your goals. Thank you for considering my application.

${closing}
${name}`;

  return { letter };
}
