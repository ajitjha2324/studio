"use client";

import Editor, { OnChange, loader } from "@monaco-editor/react";
import type { editor } from "monaco-editor";
import { useTheme } from "next-themes";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";

loader.config({
  paths: {
    vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.46.0/min/vs'
  }
});


interface CodeEditorProps {
  language?: string;
  value?: string;
  onChange?: OnChange;
  height?: string;
}

export default function CodeEditor({
  language = "javascript",
  value = "",
  onChange,
  height = "500px",
}: CodeEditorProps) {
  const { theme } = useTheme();
  const [editorTheme, setEditorTheme] = useState("light");

  useEffect(() => {
    // Monaco editor has 'vs-dark' for dark theme and 'light' for light theme
    setEditorTheme(theme === "dark" ? "vs-dark" : "light");
  }, [theme]);

  const options: editor.IStandaloneEditorConstructionOptions = {
    autoIndent: "full",
    contextmenu: true,
    fontFamily: "monospace",
    fontSize: 14,
    lineHeight: 24,
    minimap: { enabled: true },
    scrollbar: {
      verticalScrollbarSize: 8,
      horizontalScrollbarSize: 8
    },
    selectOnLineNumbers: true,
    roundedSelection: false,
    readOnly: false,
    cursorStyle: "line",
    automaticLayout: true,
  };

  return (
    <div className="rounded-md border border-input overflow-hidden">
      <Editor
        height={height}
        language={language}
        value={value}
        onChange={onChange}
        theme={editorTheme}
        options={options}
        loading={<Skeleton style={{ height }} className="w-full" />}
      />
    </div>
  );
}
