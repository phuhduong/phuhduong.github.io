export type Project = {
  id: string;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    id: '01',
    title: 'Long-Context Memory Adapter for Mamba (PyTorch)',
    description:
      'Engineered a cross-attention memory adapter for a Mamba-based LLM, storing high-loss token hidden states in a bounded KV cache to address the long-context recall bottleneck in state-space models.\n\nDoubled mean accuracy on BABILong, a long-context reasoning benchmark, from 24.3% to 54.4% while preserving the linear-time inference advantage of state-space models over Transformers.',
    href: '/papers/cos484_final.pdf',
    linkLabel: 'paper',
  },
  {
    id: '02',
    title: 'Agentic Circuit Component Sourcing System (TypeScript, Python, React)',
    description:
      'Developed an agentic LLM system for hardware engineers that translates natural language device descriptions into sourced and priced PCB component lists, reducing part selection from days to minutes.\n\nWon 1st place in the Business & Enterprise Hack category at HackPrinceton, which drew 194 projects and 600+ participants.',
    href: 'https://github.com/phuhduong/Jigsaw',
    linkLabel: 'repo',
  },
  {
    id: '03',
    title: 'Predictive Melatonin Dosing System (TypeScript, Python, C++, React Native)',
    description:
      'Engineered a sleep optimization system to mitigate nocturnal awakenings, applying a logistic model to time-series Google Health biometric data to predict wake risk and deriving a personalized melatonin release curve via SLSQP constrained optimization.\n\nWon 2nd place in the Hardware Hack category at HackPrinceton, which drew 87 projects and 250+ participants.',
    href: 'https://github.com/phuhduong/sleepsync',
    linkLabel: 'repo',
  },
];
