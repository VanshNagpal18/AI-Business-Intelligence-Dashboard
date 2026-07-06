'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader as Loader2 } from 'lucide-react';

interface QueryInputProps {
  onSubmit: (query: string) => void;
  loading: boolean;
}

const EXAMPLE_QUERIES = [
  "Show me monthly sales revenue for Q3 2024 broken down by region",
  "What are the top performing product categories by profit?",
  "Compare revenue between North and South regions",
  "Show me the total revenue by product category",
  "Which region has the highest sales in September 2024?",
];

export default function QueryInput({ onSubmit, loading }: QueryInputProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !loading) {
      onSubmit(query);
    }
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Sparkles className="h-6 w-6 text-blue-600" />
          Ask Your Business Question
        </CardTitle>
        <CardDescription>
          Type your question in natural language, and I'll generate an interactive dashboard for you
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Textarea
              placeholder="e.g., Show me the monthly sales revenue for Q3 broken down by region and highlight the top-performing product category"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-[120px] resize-none text-base"
              disabled={loading}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={!query.trim() || loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Dashboard...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Dashboard
              </>
            )}
          </Button>
        </form>

        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Example Questions:</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_QUERIES.map((example, index) => (
              <button
                key={index}
                onClick={() => handleExampleClick(example)}
                className="text-left text-sm px-3 py-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                disabled={loading}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
