"use client";

import { useState } from "react";
import { Loader2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CodeEditor from "@/components/features/code-editor";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const languages = ["javascript", "python", "java", "csharp", "go", "rust"];

const mockOutput = {
    javascript: `Hello from JavaScript!
Result: 42`,
    python: `Hello from Python!
Result: 42`,
    java: `Hello from Java!
Result: 42`,
    csharp: `Hello from C#!
Result: 42`,
    go: `Hello from Go!
Result: 42`,
    rust: `Hello from Rust!
Result: 42`,
}

export default function ClientPage() {
  const [code, setCode] = useState<string>("console.log('Hello, AlgoAce!');");
  const [language, setLanguage] = useState<string>("javascript");
  const [input, setInput] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput("");
    // Simulate API call to a sandbox environment
    setTimeout(() => {
      setOutput(`Executing with input:\n${input}\n\n---\n\n${mockOutput[language as keyof typeof mockOutput] || "Execution finished."}`);
      setIsRunning(false);
    }, 1500);
  };

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
      <div className="bg-background flex flex-col">
        <div className="p-4 flex items-center gap-4 border-b">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map(lang => (
                <SelectItem key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleRunCode} disabled={isRunning} className="bg-green-600 hover:bg-green-700 text-white">
            {isRunning ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Play className="mr-2 h-4 w-4" />
            )}
            Run
          </Button>
        </div>
        <div className="flex-1">
          <CodeEditor 
            language={language} 
            value={code} 
            onChange={(value) => setCode(value || "")} 
            height="calc(100vh - 60px - 65px - 64px)"
          />
        </div>
      </div>
      <div className="bg-background flex flex-col">
        <Tabs defaultValue="output" className="flex-1 flex flex-col">
          <div className="p-4 border-b">
            <TabsList>
              <TabsTrigger value="output">Output</TabsTrigger>
              <TabsTrigger value="input">Input</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="output" className="flex-1 m-0">
            <Card className="h-full border-none rounded-none">
              <CardContent className="p-0 h-full">
                {isRunning ? (
                    <div className="flex h-full items-center justify-center">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                        <p className="ml-4 text-muted-foreground">Running code...</p>
                    </div>
                ) : (
                    <pre className="h-full w-full p-4 font-mono text-sm whitespace-pre-wrap bg-card rounded-md overflow-auto">
                        {output || <span className="text-muted-foreground">Output will be displayed here.</span>}
                    </pre>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="input" className="flex-1 m-0">
            <Textarea
              placeholder="Enter standard input (stdin) for your code here."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="h-full w-full resize-none border-0 rounded-none focus-visible:ring-0"
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
