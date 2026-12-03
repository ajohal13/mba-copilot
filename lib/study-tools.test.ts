import assert from 'node:assert/strict';
import { test } from 'node:test';

import { matchesSearch } from './doc-search.ts';
import { chatToText } from './export-chat.ts';
import { STUDY_MODES, studyPrompt } from './study-modes.ts';

test('every study mode includes the topic', () => {
  for (const { id } of STUDY_MODES) assert.match(studyPrompt(id, '  pricing  '), /: pricing\n/);
});

test('an empty topic means the documents as a whole', () => {
  assert.match(studyPrompt('summarize', '   '), /the main ideas in my documents/);
});

test('an exported chat lists each source file once', () => {
  const text = chatToText([
    { role: 'user', content: 'What is WACC?' },
    { role: 'assistant', content: 'A blend.', sources: [{ filename: 'a.pdf' }, { filename: 'a.pdf' }] },
  ]);
  assert.equal(text, 'You:\nWhat is WACC?\n\n---\n\nMBA Copilot:\nA blend.\n\nSources:\n- a.pdf\n');
});

test('search ignores case and matches folder names in a path', () => {
  assert.equal(matchesSearch('Marketing/Case 1.pdf', 'marketing'), true);
  assert.equal(matchesSearch('Finance/wacc.pdf', 'marketing'), false);
});
