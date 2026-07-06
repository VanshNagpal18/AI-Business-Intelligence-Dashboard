export interface QueryRequest {
  query: string;
  table_name?: string;
  conversation_history?: Array<{ role: string; content: string }>;
}

export interface ChartConfig {
  type: string;
  x_axis: string;
  y_axis: string;
  reasoning: string;
}

export interface QueryResponse {
  success: boolean;
  data?: Array<Record<string, any>>;
  chart_type?: string;
  chart_config?: ChartConfig;
  sql_query?: string;
  error?: string;
  message?: string;
}

export interface SchemaInfo {
  table_name: string;
  columns: Array<{ name: string; type: string }>;
  sample_data: Array<Record<string, any>>;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function queryDashboard(request: QueryRequest): Promise<QueryResponse> {
  const response = await fetch(`${API_BASE_URL}/api/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return response.json();
}

export async function getSchema(tableName: string = 'sales_data'): Promise<SchemaInfo> {
  const response = await fetch(`${API_BASE_URL}/api/schema?table_name=${tableName}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch schema: ${response.statusText}`);
  }

  return response.json();
}

export async function uploadCSV(file: File): Promise<any> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/api/upload-csv`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`CSV upload failed: ${response.statusText}`);
  }

  return response.json();
}

export async function checkHealth(): Promise<{ status: string; gemini_configured: boolean; supabase_configured: boolean }> {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error(`Health check failed: ${response.statusText}`);
  }

  return response.json();
}
