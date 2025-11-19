import ClientPage from './client-page';

export const metadata = {
    title: "DSA Problem Generator | AlgoAce",
    description: "Generate DSA problems based on topic and difficulty.",
}

export default function DsaProblemsPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">DSA Problem Generator</h1>
        <p className="text-muted-foreground mt-2">
          Generate unique Data Structures and Algorithms problems using AI. Select a topic and difficulty to get started.
        </p>
      </header>
      <ClientPage />
    </div>
  );
}
