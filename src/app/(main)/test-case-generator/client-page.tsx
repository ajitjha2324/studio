"use client";

import { useState } from "react";
import { Loader2, Copy } from "lucide-react";
import { generateTestCases, GenerateTestCasesOutput } from "@/ai/flows/generate-test-cases";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CodeEditor from "@/components/features/code-editor";
import { useToast } from "@/hooks/use-toast";

const languages = ["javascript", "python", "java", "csharp", "go", "rust"];

export default function ClientPage() {
  const [code, setCode] = useState<string>("");
  const [language, setLanguage] = useState<string>("javascript");
  const [result, setResult] = useState<GenerateTestCasesOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!code.trim()) {
      toast({
        title: "Input required",
        description: "Please enter some code to generate test cases for.",
        variant: "destructive"
      });
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const testCases = await generateTestCases({ code, language });
      setResult(testCases);
    } catch (error) {
      console.error("Test case generation failed:", error);
      toast({
        title: "Generation Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard!" });
  };

  return (
    <div className="grid gap-8">
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-4">
            <div className="flex items-center gap-4">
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
              <Button onClick={handleGenerate} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Test Cases"
                )}
              </Button>
            </div>
            <CodeEditor language={language} value={code} onChange={(value) => setCode(value || "")} />
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {result && (
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Basic</TabsTrigger>
            <TabsTrigger value="edge">Edge</TabsTrigger>
            <TabsTrigger value="large">Large Input</TabsTrigger>
            <TabsTrigger value="random">Randomized</TabsTrigger>
          </TabsList>
          <TestCaseTabContent value="basic" content={result.basicTestCases} onCopy={handleCopy} />
          <TestCaseTabContent value="edge" content={result.edgeTestCases} onCopy={handleCopy} />
          <TestCaseTabContent value="large" content={result.largeInputTestCases} onCopy={handleCopy} />
          <TestCaseTabContent value="random" content={result.randomizedTestCases} onCopy={handleCopy} />
        </Tabs>
      )}
    </div>
  );
}

interface TestCaseTabContentProps {
    value: string;
    content: string;
    onCopy: (text: string) => void;
}

function TestCaseTabContent({ value, content, onCopy }: TestCaseTabContentProps) {
    return (
        <TabsContent value={value}>
            <Card>
              <CardContent className="relative p-4">
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => onCopy(content)}>
                    <Copy className="h-4 w-4" />
                </Button>
                <pre className="text-sm whitespace-pre-wrap bg-muted rounded-md p-4 max-h-[400px] overflow-auto">{content}</pre>
              </CardContent>
            </Card>
        </TabsContent>
    )
}
