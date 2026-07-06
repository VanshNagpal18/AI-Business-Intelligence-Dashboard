'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CircleCheck as CheckCircle2, Code as Code2, TrendingUp } from 'lucide-react';
import ChartDisplay from './ChartDisplay';
import { QueryResponse } from '@/lib/api';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface DashboardProps {
  result: QueryResponse;
  query: string;
}

export default function Dashboard({ result, query }: DashboardProps) {
  if (!result.success) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {result.error || result.message || 'An error occurred while processing your query'}
        </AlertDescription>
      </Alert>
    );
  }

  if (!result.data || result.data.length === 0) {
    return (
      <Alert>
        <AlertTitle>No Data Found</AlertTitle>
        <AlertDescription>
          {result.message || 'No data matches your query. Try rephrasing or asking a different question.'}
        </AlertDescription>
      </Alert>
    );
  }

  const stats = [
    {
      title: 'Records Found',
      value: result.data.length.toLocaleString(),
      icon: CheckCircle2,
      color: 'text-green-600',
    },
    {
      title: 'Chart Type',
      value: result.chart_type || 'table',
      icon: TrendingUp,
      color: 'text-blue-600',
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-blue-500/20 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950 dark:to-background">
        <CardHeader>
          <CardTitle className="text-2xl">Analysis Results</CardTitle>
          <CardDescription className="text-base">
            Query: <span className="font-medium text-foreground italic">&quot;{query}&quot;</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.title} className="flex items-center space-x-4 p-4 rounded-lg bg-background border">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="visualization" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="visualization">Visualization</TabsTrigger>
          <TabsTrigger value="details">Query Details</TabsTrigger>
        </TabsList>

        <TabsContent value="visualization" className="space-y-4">
          <ChartDisplay
            data={result.data}
            chartType={result.chart_type || 'table'}
            chartConfig={result.chart_config}
            title="Data Visualization"
          />
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="h-5 w-5" />
                Generated SQL Query
              </CardTitle>
              <CardDescription>
                The SQL query that was generated from your natural language request
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="p-4 bg-secondary rounded-md overflow-x-auto text-sm">
                <code>{result.sql_query}</code>
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm">
                  <span className="font-medium">Total Records:</span> {result.data.length}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Columns:</span>{' '}
                  {Object.keys(result.data[0]).map((key, index) => (
                    <Badge key={key} variant="outline" className="ml-1">
                      {key}
                    </Badge>
                  ))}
                </p>
                {result.chart_config?.reasoning && (
                  <p className="text-sm mt-4">
                    <span className="font-medium">Chart Selection Reasoning:</span>{' '}
                    {result.chart_config.reasoning}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
