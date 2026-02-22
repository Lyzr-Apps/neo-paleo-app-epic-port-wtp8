import { Section } from './types';

export const SECTIONS: Section[] = [
  {
    id: 1,
    title: 'Definition & Boundaries',
    subtitle: 'Section 1A',
    prompt: `What is NeoPaleoism?

Define it in your own words and include: reconnection, noticing, bridging modern life + ancient knowledge, bridging tech back to nature, joy as principle. Then list 3 things NeoPaleoism is NOT and explain why.`,
  },
  {
    id: 2,
    title: 'Noticing',
    subtitle: 'Section 2A',
    prompt: `What does "the art of noticing" mean in practice?

Give 4 examples: self, nature, people, technology. Include one micro-joy moment and why it matters in NeoPaleoism.`,
  },
  {
    id: 3,
    title: 'Interconnection & Systems',
    subtitle: 'Section 3A',
    prompt: `Explain interconnection ("butterfly effect") without spiraling.

Describe ripple effects; explain how NeoPaleoism avoids guilt loops, perfectionism, doom thinking. Include one realistic example.`,
  },
  {
    id: 4,
    title: 'Joy as Method',
    subtitle: 'Section 4A',
    prompt: `Why is joy a core principle of NeoPaleoism?

Explain joy as practice (not hedonism). Include: joy supports resilience, compassion/community, protection against burnout/purity culture. Give 2 concrete examples of joyful noticing.`,
  },
  {
    id: 5,
    title: 'Impact Without Guilt',
    subtitle: 'Section 5A',
    prompt: `How does NeoPaleoism define responsibility without weaponizing shame?

Explain: responsibility vs guilt, care vs purity, progress vs perfection. End with one personal guideline (rule/mantra/boundary/filter).`,
  },
  {
    id: 6,
    title: 'Ability-Aware Ethics',
    subtitle: 'Section 6A',
    prompt: `What is ability-aware ethics and why is it essential?

Explain how capacity limits affect ethical action. Include one scenario and what fair expectations look like.`,
  },
  {
    id: 7,
    title: 'Nature & Ethnobotany',
    subtitle: 'Section 7A',
    prompt: `What does an ethical relationship with plants look like in NeoPaleoism?

Harvest/use allowed but optional. Must include: noticing applied to nature, reciprocity, humility/safety. Include one plant (local or researched) and discuss people-plant relationship responsibly.`,
  },
  {
    id: 8,
    title: 'Technology Integration',
    subtitle: 'Section 8A',
    prompt: `Where is the line between "tech as tool" and "tech as master"?

Include: one tech example supporting reconnection, one eroding noticing, one realistic boundary.`,
  },
  {
    id: 9,
    title: 'Culture, Media & Belief Systems',
    subtitle: 'Section 9A',
    prompt: `Identify one belief system or cultural pattern NeoPaleoism challenges -- and why.

Choose religion/philosophy teaching, cultural norm, or piece of media. Explain what it gets right (if anything), what it gets wrong, and what NeoPaleoism offers instead.`,
  },
  {
    id: 10,
    title: 'Personal Integration',
    subtitle: 'Section 10A',
    prompt: `Design your "NeoPaleoism baseline practice."

Bridge: self, nature, people/community, technology. Must include: noticing, joy, ability-aware pacing, anti-perfectionism protection.`,
  },
];

export function getPrerequisiteMessage(sectionId: number): string {
  if (sectionId === 1) return '';
  if (sectionId <= 4) return `Complete Section ${sectionId - 1} first`;
  return 'Complete Sections 1-4 first';
}
