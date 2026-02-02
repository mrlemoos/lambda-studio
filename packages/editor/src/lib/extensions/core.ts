import {Node} from '@tiptap/core';

/** The name of the document node. */
export const DOCUMENT_NODE_NAME = 'doc' as const;

/** The name of the text node. */
export const TEXT_NODE_NAME = 'text' as const;

/** The name of the paragraph node. */
export const PARAGRAPH_NODE_NAME = 'paragraph' as const;

// Minimal Document extension - required root node
export const Document = Node.create({
  name: DOCUMENT_NODE_NAME,
  topNode: true,
  content: 'block+',
});

// Minimal Text extension - required for text content
export const Text = Node.create({
  name: TEXT_NODE_NAME,
  group: 'inline',
});

// Minimal Paragraph extension - fallback block node (lower priority than Action)
declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    paragraph: {
      /**
       * Set a paragraph
       */
      setParagraph: () => ReturnType;
    };
  }
}

export const Paragraph = Node.create({
  name: PARAGRAPH_NODE_NAME,
  priority: 100, // Lower priority so Action is default
  group: 'block',
  content: 'inline*',
  parseHTML() {
    return [{tag: 'p'}];
  },
  renderHTML({HTMLAttributes}) {
    return ['p', HTMLAttributes, 0];
  },
  addCommands() {
    return {
      setParagraph:
        () =>
        ({commands}) => {
          return commands.setNode(this.name);
        },
    };
  },
});
