import ClientPage from './client-page';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const metadata = {
    title: "AI Code Analysis | AlgoAce",
    description: "Analyze code for errors, optimizations, and complexity.",
}

export default function CodeAnalysisPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">AI Code Analysis</h1>
        <p className="text-muted-foreground mt-2">
          Paste your code below to get an AI-powered analysis of potential errors, bugs, and optimization opportunities.
        </p>
      </header>
      <ClientPage />
    </div>
  );
}
