'use client';

import { useState } from 'react';
import QueryInput from '@/components/QueryInput';
import Dashboard from '@/components/Dashboard';
import ChatInterface from '@/components/ChatInterface';
import CSVUpload from '@/components/CSVUpload';
import { queryDashboard, QueryResponse } from '@/lib/api';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Brain, Database, TrendingUp, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QueryResponse | null>(null);
  const [currentQuery, setCurrentQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [tableName, setTableName] = useState('sales_data');

  const handleQuery = async (query: string, conversationHistory?: Array<{ role: string; content: string }>) => {
    setLoading(true);
    setError(null);
    setCurrentQuery(query);

    try {
      const response = await queryDashboard({
        query,
        table_name: tableName,
        conversation_history: conversationHistory,
      });

      setResult(response);
    } catch (err: any) {
      setError(err.message || 'An error occurred while processing your query');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFollowUp = (query: string, history: any[]) => {
    handleQuery(query, history);
  };

  const handleCSVUpload = (newTableName: string) => {
    setTableName(newTableName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="h-12 w-12 text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Business Intelligence
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Turn natural language into interactive dashboards instantly. Ask questions about your business data and get beautiful visualizations powered by AI.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-blue-500/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Sparkles className="h-8 w-8 text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Natural Language</h3>
                  <p className="text-sm text-muted-foreground">
                    Ask questions in plain English, no SQL knowledge required
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-8 w-8 text-purple-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Smart Visualizations</h3>
                  <p className="text-sm text-muted-foreground">
                    AI automatically selects the best chart type for your data
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Database className="h-8 w-8 text-green-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Your Data</h3>
                  <p className="text-sm text-muted-foreground">
                    Upload CSV files or use our sample business data
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <QueryInput onSubmit={handleQuery} loading={loading} />

          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result && <Dashboard result={result} query={currentQuery} />}

          {result && result.success && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChatInterface onFollowUpQuery={handleFollowUp} loading={loading} />
              <CSVUpload onUploadSuccess={handleCSVUpload} />
            </div>
          )}

          {!result && !loading && <CSVUpload onUploadSuccess={handleCSVUpload} />}
        </div>

        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>Powered by Google Gemini AI • Built with Next.js & FastAPI</p>
        </footer>
      </div>
    </div>
  );
}
