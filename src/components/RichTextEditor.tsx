import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const handleSave = () => {
    const contentState = editorState.getCurrentContent();
    const rawContent = convertToRaw(contentState);
    console.log('Saved content:', rawContent);
  };

  return (
    <div className="border p-4 rounded-md shadow-md">
      <Toolbar />
      <Editor 
        editorState={editorState} 
        onChange={handleEditorChange} 
        plugins={[toolbarPlugin]} 
        production-ready="Start typing..." 
      />
      <button 
        onClick={handleSave} 
        className="mt-4 bg-blue-500 text-white p-2 rounded-md"
      >
        Save
      </button>
    </div>
  );
};

export default RichTextEditor;