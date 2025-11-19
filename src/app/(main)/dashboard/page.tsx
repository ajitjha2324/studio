import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Beaker, Puzzle, TerminalSquare, Users } from "lucide-react";

const features = [
  {
    title: "AI Code Analysis",
    description: "Get detailed feedback on errors, optimizations, and complexity.",
    href: "/code-analysis",
    icon: ClipboardCheck,
  },
  {
    title: "Test Case Generation",
    description: "Automatically create basic, edge, and large input test cases.",
    href: "/test-case-generator",
    icon: Beaker,
  },
  {
    title: "DSA Problems",
    description: "Generate new DSA problems by topic and difficulty.",
    href: "/dsa-problems",
    icon: Puzzle,
  },
  {
    title: "Code Sandbox",
    description: "Execute code in a secure environment and see the results.",
    href: "/sandbox",
    icon: TerminalSquare,
  },
  {
    title: "Collaboration",
    description: "Code with others in real-time with shared editors and chat.",
    href: "/collaboration",
    icon: Users,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>

      <div className="bg-card border rounded-lg p-8 text-center shadow-sm">
        <h1 className="text-4xl font-bold tracking-tight text-primary">
          Welcome to AlgoAce
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Your AI-powered companion for mastering algorithms and data structures. Analyze code, generate test cases, and collaborate in real-time.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.href} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">{feature.title}</CardTitle>
              <feature.icon className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
              <Link href={feature.href} passHref>
                <Button variant="outline" size="sm">
                  Go to Feature <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
