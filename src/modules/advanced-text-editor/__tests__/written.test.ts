import { readFileSync } from 'node:fs';

import { Editor, type JSONContent } from '@tiptap/core';
import { tipTapDocumentToMarkdown } from 'twenty-shared/utils';

import { isAllSaid } from '@/activities/isAllSaid';
import { buildAdvancedTextEditorExtensions } from '@/advanced-text-editor/utils/buildAdvancedTextEditorExtensions';
import { serializeJsonContentAsAdvancedTextEditorDocument } from '@/advanced-text-editor/utils/serializeJsonContentAsAdvancedTextEditorDocument';
import { RICH_TEXT_FIELD_EDITOR_PROFILE } from '@/object-record/record-field/ui/meta-types/input/constants/RichTextFieldEditorProfile';

jest.mock('@tiptap/react', () => ({
  ...jest.requireActual('@tiptap/react'),
  ReactNodeViewRenderer: () => () => ({}),
}));

const opened = (content: unknown) =>
  new Editor({
    extensions: buildAdvancedTextEditorExtensions({
      profile: RICH_TEXT_FIELD_EDITOR_PROFILE,
      context: {},
      placeholder: undefined,
      readonly: false,
    }),
    content: content as JSONContent,
  });
const kept = (editor: Editor) => {
  const whole = serializeJsonContentAsAdvancedTextEditorDocument(
    editor.getJSON(),
  );
  const body = tipTapDocumentToMarkdown(whole);
  const again = opened(RICH_TEXT_FIELD_EDITOR_PROFILE.parseLegacyDocument(body));

  return {
    blocks: whole,
    body,
    isAllSaid: isAllSaid(editor, editor.getJSON(), body),
    // What stands there when only the plain text is left.
    again: serializeJsonContentAsAdvancedTextEditorDocument(again.getJSON()),
  };
};

type Kept = { name: string; blocks: string; body: string };

/** What the new screens expect of this editor (`screens/part/written.json` of Scope). */
const { documents, texts }: {
  documents: (Kept & { isAllSaid: boolean; again: string })[];
  texts: (Kept & { text: string })[];
} = JSON.parse(
  readFileSync(
    `${__dirname}/../../../../.scope/screens/part/written.json`,
    'utf8',
  ),
);

// It only warns of what it cannot take, and then holds nothing.
beforeEach(() => {
  jest.spyOn(console, 'warn').mockImplementation((...said) => {
    throw new Error(said.join(' '));
  });
});

it.each(documents)('keeps "$name" as the new screens expect it', (one) => {
  expect({ name: one.name, ...kept(opened(JSON.parse(one.blocks))) }).toEqual(
    one,
  );
});

it.each(texts)('reads "$name" as the new screens expect it', (one) => {
  const { blocks, body } = kept(
    opened(RICH_TEXT_FIELD_EDITOR_PROFILE.parseLegacyDocument(one.text)),
  );

  expect({ blocks, body }).toEqual({ blocks: one.blocks, body: one.body });
});
