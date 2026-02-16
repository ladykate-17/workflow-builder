/**
 * Predefined static questions for new nodes (PRD: "use predefined, static questions").
 * Order is stable; first question matches design (co-insurance / diagnostic lab).
 */
export const PREDEFINED_QUESTIONS: readonly string[] = [
  'What percentage does the plan cover for co-insurance on diagnostic lab services?',
  'What is the out-of-pocket maximum for an individual on this plan?',
  'Does the plan require a referral for specialist visits?',
  'What is the deductible amount for in-network services?',
  'Are generic drugs covered under the pharmacy benefit?',
]
