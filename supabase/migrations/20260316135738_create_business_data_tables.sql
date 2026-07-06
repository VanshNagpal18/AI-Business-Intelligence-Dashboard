/*
  # Create Business Intelligence Sample Data Schema

  1. New Tables
    - `sales_data`
      - `id` (uuid, primary key)
      - `date` (date) - Transaction date
      - `region` (text) - Sales region
      - `product_category` (text) - Product category
      - `product_name` (text) - Product name
      - `quantity` (integer) - Quantity sold
      - `revenue` (numeric) - Revenue generated
      - `cost` (numeric) - Cost of goods
      - `profit` (numeric) - Profit (revenue - cost)
      - `created_at` (timestamptz)
    
    - `csv_uploads`
      - `id` (uuid, primary key)
      - `user_id` (text) - Session identifier
      - `filename` (text) - Original filename
      - `table_name` (text) - Generated table name for the CSV data
      - `columns` (jsonb) - Column metadata
      - `row_count` (integer) - Number of rows
      - `created_at` (timestamptz)
    
    - `dashboard_queries`
      - `id` (uuid, primary key)
      - `user_query` (text) - Natural language query
      - `generated_sql` (text) - Generated SQL
      - `chart_type` (text) - Recommended chart type
      - `result_data` (jsonb) - Query results
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public access (for demo purposes)
*/

-- Create sales_data table
CREATE TABLE IF NOT EXISTS sales_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL,
  region text NOT NULL,
  product_category text NOT NULL,
  product_name text NOT NULL,
  quantity integer NOT NULL DEFAULT 0,
  revenue numeric(10, 2) NOT NULL DEFAULT 0,
  cost numeric(10, 2) NOT NULL DEFAULT 0,
  profit numeric(10, 2) NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create csv_uploads table
CREATE TABLE IF NOT EXISTS csv_uploads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  filename text NOT NULL,
  table_name text NOT NULL,
  columns jsonb NOT NULL DEFAULT '[]'::jsonb,
  row_count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create dashboard_queries table
CREATE TABLE IF NOT EXISTS dashboard_queries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_query text NOT NULL,
  generated_sql text,
  chart_type text,
  result_data jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE sales_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE csv_uploads ENABLE ROW LEVEL SECURITY;
ALTER TABLE dashboard_queries ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (demo purposes)
CREATE POLICY "Allow public read access to sales_data"
  ON sales_data FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to sales_data"
  ON sales_data FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read access to csv_uploads"
  ON csv_uploads FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to csv_uploads"
  ON csv_uploads FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read access to dashboard_queries"
  ON dashboard_queries FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to dashboard_queries"
  ON dashboard_queries FOR INSERT
  TO anon
  WITH CHECK (true);

-- Insert sample sales data
INSERT INTO sales_data (date, region, product_category, product_name, quantity, revenue, cost, profit) VALUES
  -- Q3 2024 Data
  ('2024-07-01', 'North', 'Electronics', 'Laptop', 45, 67500.00, 40500.00, 27000.00),
  ('2024-07-01', 'South', 'Electronics', 'Smartphone', 120, 84000.00, 60000.00, 24000.00),
  ('2024-07-01', 'East', 'Furniture', 'Office Chair', 30, 15000.00, 9000.00, 6000.00),
  ('2024-07-01', 'West', 'Clothing', 'Jacket', 200, 40000.00, 20000.00, 20000.00),
  
  ('2024-07-15', 'North', 'Electronics', 'Tablet', 80, 40000.00, 24000.00, 16000.00),
  ('2024-07-15', 'South', 'Furniture', 'Desk', 25, 18750.00, 12500.00, 6250.00),
  ('2024-07-15', 'East', 'Electronics', 'Laptop', 50, 75000.00, 45000.00, 30000.00),
  ('2024-07-15', 'West', 'Clothing', 'Shoes', 150, 22500.00, 11250.00, 11250.00),
  
  ('2024-08-01', 'North', 'Furniture', 'Bookshelf', 40, 16000.00, 10000.00, 6000.00),
  ('2024-08-01', 'South', 'Electronics', 'Laptop', 60, 90000.00, 54000.00, 36000.00),
  ('2024-08-01', 'East', 'Clothing', 'T-Shirt', 300, 15000.00, 6000.00, 9000.00),
  ('2024-08-01', 'West', 'Electronics', 'Smartphone', 100, 70000.00, 50000.00, 20000.00),
  
  ('2024-08-15', 'North', 'Clothing', 'Jeans', 180, 32400.00, 16200.00, 16200.00),
  ('2024-08-15', 'South', 'Furniture', 'Office Chair', 35, 17500.00, 10500.00, 7000.00),
  ('2024-08-15', 'East', 'Electronics', 'Tablet', 90, 45000.00, 27000.00, 18000.00),
  ('2024-08-15', 'West', 'Furniture', 'Desk', 30, 22500.00, 15000.00, 7500.00),
  
  ('2024-09-01', 'North', 'Electronics', 'Smartphone', 110, 77000.00, 55000.00, 22000.00),
  ('2024-09-01', 'South', 'Clothing', 'Jacket', 220, 44000.00, 22000.00, 22000.00),
  ('2024-09-01', 'East', 'Furniture', 'Bookshelf', 45, 18000.00, 11250.00, 6750.00),
  ('2024-09-01', 'West', 'Electronics', 'Laptop', 55, 82500.00, 49500.00, 33000.00),
  
  ('2024-09-15', 'North', 'Furniture', 'Office Chair', 38, 19000.00, 11400.00, 7600.00),
  ('2024-09-15', 'South', 'Electronics', 'Tablet', 85, 42500.00, 25500.00, 17000.00),
  ('2024-09-15', 'East', 'Clothing', 'Shoes', 160, 24000.00, 12000.00, 12000.00),
  ('2024-09-15', 'West', 'Furniture', 'Desk', 28, 21000.00, 14000.00, 7000.00),
  
  -- Additional data for richer analysis
  ('2024-09-20', 'North', 'Electronics', 'Laptop', 70, 105000.00, 63000.00, 42000.00),
  ('2024-09-20', 'East', 'Electronics', 'Smartphone', 130, 91000.00, 65000.00, 26000.00),
  ('2024-09-25', 'South', 'Furniture', 'Bookshelf', 50, 20000.00, 12500.00, 7500.00),
  ('2024-09-25', 'West', 'Clothing', 'Jeans', 190, 34200.00, 17100.00, 17100.00);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_sales_data_date ON sales_data(date);
CREATE INDEX IF NOT EXISTS idx_sales_data_region ON sales_data(region);
CREATE INDEX IF NOT EXISTS idx_sales_data_category ON sales_data(product_category);
