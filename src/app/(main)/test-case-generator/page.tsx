import ClientPage from './client-page';

export const metadata = {
    title: "Test Case Generator | AlgoAce",
    description: "Generate basic, edge, large input, and randomized test cases.",
}

export default function TestCaseGeneratorPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Test Case Generator</h1>
        <p className="text-muted-foreground mt-2">
          Provide your code and let AI generate comprehensive test cases for you.
        </p>
      </header>
      <ClientPage />
    </div>
  );
}
