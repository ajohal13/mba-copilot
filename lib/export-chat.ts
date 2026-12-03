/** Turns a conversation into a text file. Free of React imports so `node --test` runs it. */

interface ExportMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: ReadonlyArray<{ filename: string }>;
}

/** The conversation as plain text, each answer followed by the names of its source files. */
export function chatToText(messages: readonly ExportMessage[]): string {
  const blocks = messages.map((message) => {
    const speaker = message.role === 'user' ? 'You' : 'MBA Copilot';
    const files = [...new Set((message.sources ?? []).map((source) => source.filename))];
    const sources = files.length > 0 ? `\n\nSources:\n${files.map((f) => `- ${f}`).join('\n')}` : '';
    return `${speaker}:\n${message.content}${sources}`;
  });
  return `${blocks.join('\n\n---\n\n')}\n`;
}
