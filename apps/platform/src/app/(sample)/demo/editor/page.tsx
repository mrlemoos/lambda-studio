'use client';
import {Editor, WELCOME_SCRIPT} from '@lambda-studio/editor';
import {useState, type JSX} from 'react';

export default function Page(): JSX.Element {
  const [content, setContent] = useState(WELCOME_SCRIPT);

  function handleTextChange({content}: Editor.TextChangeEvent) {
    setContent(content);
  }

  return (
    <div className="container mx-auto max-w-3xl">
      <Editor content={content} onTextChange={handleTextChange} />
    </div>
  );
}
