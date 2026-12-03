/** The one-click study modes. Free of React imports so `node --test` runs it directly. */

export type StudyMode = 'summarize' | 'case-prep' | 'cold-call';

export const STUDY_MODES: ReadonlyArray<{ id: StudyMode; label: string; hint: string }> = [
  { id: 'summarize', label: 'Summarize', hint: 'Key takeaways on your topic' },
  { id: 'case-prep', label: 'Case prep', hint: 'Issue, options, trade-offs and a recommendation' },
  { id: 'cold-call', label: 'Cold-call me', hint: 'One question at a time, with feedback on your answers' },
];

/** The question a study mode sends. An empty topic means the documents as a whole. */
export function studyPrompt(mode: StudyMode, topic: string): string {
  const subject = topic.trim() || 'the main ideas in my documents';
  switch (mode) {
    case 'summarize':
      return `Summarize what my documents say about: ${subject}\n\nLead with the key takeaways as bullet points.`;
    case 'case-prep':
      return `Help me prepare a case discussion on: ${subject}\n\nGive the core issue, the options and their trade-offs with evidence, and a recommendation. Then list two questions that would pressure-test it.`;
    case 'cold-call':
      return `Cold-call me on: ${subject}\n\nAsk me one challenging question based on my documents and wait for my answer. After I reply, critique my answer, then ask the next question.`;
  }
}
