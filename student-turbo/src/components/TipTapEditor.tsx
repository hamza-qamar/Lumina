"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect } from "react";

interface EditorProps {
  content: string;
  onChange: (content: string) => void;
  isEditable?: boolean;
}

const TipTapEditor = ({ content, onChange, isEditable = true }: EditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Start typing your notes or generate them using AI...",
      }),
    ],
    content: content,
    editorProps: {
      attributes: {
        class: "prose prose-invert max-w-none focus:outline-none min-h-[500px] text-zinc-300",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editable: isEditable,
    immediatelyRender: false, // <--- THIS LINE FIXES THE ERROR
  });

  // Update editor content if the parent changes it (e.g., after AI generation)
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) {
    return null;
  }

  return <EditorContent editor={editor} />;
};

export default TipTapEditor;