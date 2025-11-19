"use client";

import { useState } from "react";
import { Loader2, Copy } from "lucide-react";
import { generateDSAProblem, GenerateDSAProblemOutput } from "@/ai/flows/generate-dsa-problems";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";

const topics = ["Arrays", "Linked Lists", "Trees", "Graphs", "Dynamic Programming", "Strings", "Sorting", "Searching"];
const difficulties = ["Beginner", "Intermediate", "Expert", "Advanced"];

export default function ClientPage() {
  const [topic, setTopic] = useState<string>("Arrays");
  const [difficulty, setDifficulty] = useState<string>("Beginner");
  const [result, setResult] = useState<GenerateDSAProblemOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const problem = await generateDSAProblem({ topic, difficulty });
      setResult(problem);
    } catch (error) {
      console.error("DSA problem generation failed:", error);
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
  
  const fullProblemText = result ? `Problem Statement:\n${result.problemStatement}\n\nInput Format:\n${result.inputFormat}\n\nOutput Format:\n${result.outputFormat}\n\nConstraints:\n${result.constraints}` : "";

  return (
    <div className="grid gap-8">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="grid gap-1.5 w-full sm:w-auto">
              <Label htmlFor="topic-select">Topic</Label>
              <Select value={topic} onValueChange={setTopic}>
                <SelectTrigger id="topic-select" className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Select Topic" />
                </SelectTrigger>
                <SelectContent>
                  {topics.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5 w-full sm:w-auto">
              <Label htmlFor="difficulty-select">Difficulty</Label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger id="difficulty-select" className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Select Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full sm:w-auto pt-2 sm:pt-[22px]">
              <Button onClick={handleGenerate} disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Problem"
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {result && (
        <Card className="relative">
          <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-8 w-8" onClick={() => handleCopy(fullProblemText)}>
              <Copy className="h-4 w-4" />
          </Button>
          <CardHeader>
            <CardTitle>Generated DSA Problem</CardTitle>
            <CardDescription>Topic: {topic} | Difficulty: {difficulty}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Problem Statement</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.problemStatement}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Input Format</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.inputFormat}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Output Format</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.outputFormat}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Constraints</h3>
              <pre className="text-sm whitespace-pre-wrap bg-muted rounded-md p-2 font-mono">{result.constraints}</pre>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
