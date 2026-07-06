# Demo Queries for Presentation

Use these progressively complex queries to showcase the AI BI Dashboard capabilities.

## Basic Level Queries

### Query 1: Simple Aggregation
**Query:** "Show me total revenue by region"

**Expected Result:**
- Chart Type: Bar chart
- Data: Revenue aggregated by 4 regions (North, South, East, West)
- Demonstrates: Basic aggregation and categorical comparison

### Query 2: Category Analysis
**Query:** "What are the top performing product categories by profit?"

**Expected Result:**
- Chart Type: Bar chart
- Data: Product categories ranked by total profit
- Demonstrates: Aggregation with ordering

## Intermediate Level Queries

### Query 3: Time Series Analysis
**Query:** "Show me monthly sales revenue for Q3 2024 broken down by region"

**Expected Result:**
- Chart Type: Line chart (or multi-bar chart)
- Data: Revenue over time (July, August, September) with regional breakdown
- Demonstrates: Time-based analysis, grouping, multi-dimensional data

### Query 4: Comparative Analysis
**Query:** "Compare revenue between Electronics and Furniture categories"

**Expected Result:**
- Chart Type: Bar chart
- Data: Revenue comparison for two specific categories
- Demonstrates: Filtering, comparison

### Query 5: Regional Deep Dive
**Query:** "Which region has the highest sales in September 2024?"

**Expected Result:**
- Chart Type: Bar or Pie chart
- Data: Sales by region filtered for September
- Demonstrates: Date filtering, aggregation

## Advanced Level Queries

### Query 6: Multi-Metric Analysis
**Query:** "Show me revenue, cost, and profit by product category"

**Expected Result:**
- Chart Type: Bar chart with multiple series
- Data: Three metrics across all categories
- Demonstrates: Multi-metric visualization

### Query 7: Complex Time-Based Query
**Query:** "Display daily revenue trends for the East region in August 2024"

**Expected Result:**
- Chart Type: Line chart
- Data: Daily revenue for specific region and month
- Demonstrates: Fine-grained time analysis with filtering

### Query 8: Detailed Business Question
**Query:** "Show me the monthly sales revenue for Q3 broken down by region and highlight the top-performing product category"

**Expected Result:**
- Chart Type: Potentially multiple charts or complex visualization
- Data: Time series by region + category ranking
- Demonstrates: Complex multi-part question handling

## Follow-Up Questions (Chat Feature Demo)

After generating any dashboard, demonstrate the chat feature with these follow-ups:

### Starting from "Total revenue by region"
1. "Now filter this to only show the North region"
2. "Add profit to this chart"
3. "Sort by revenue descending"

### Starting from "Monthly revenue for Q3"
1. "Show me the same for just September"
2. "Break this down by product category"
3. "Which month had the highest revenue?"

## CSV Upload Demo

To demonstrate CSV upload functionality:

1. Create a sample CSV file named `sample_sales.csv`:
```csv
date,product,region,revenue,units
2024-10-01,Widget A,North,15000,150
2024-10-01,Widget B,South,12000,120
2024-10-02,Widget A,East,18000,180
2024-10-02,Widget C,West,9000,90
```

2. Upload via the CSV Upload component

3. Ask: "Show me total revenue by product from my uploaded data"

## Expected Error Handling Demos

### Query with Missing Data
**Query:** "Show me sales data for 2023"

**Expected Result:**
- Error message: "No data found matching your query"
- Demonstrates: Graceful handling of queries with no results

### Ambiguous Query
**Query:** "Show me stuff"

**Expected Result:**
- Either request clarification or generate generic overview
- Demonstrates: Handling vague queries

### Invalid Data Request
**Query:** "Show me employee salaries"

**Expected Result:**
- Error message: "Data not available in the current dataset"
- Demonstrates: Hallucination prevention

## Presentation Flow

### 10-Minute Presentation Structure

**Minute 0-2: Introduction**
- Show homepage
- Explain the problem (technical barrier to data insights)
- Highlight key features

**Minute 2-4: Basic Demo**
- Query 1: "Show me total revenue by region"
- Explain how it works (NL → SQL → Chart)
- Show the generated SQL in details tab

**Minute 4-6: Intermediate Demo**
- Query 3: "Show me monthly sales revenue for Q3 2024 broken down by region"
- Highlight automatic chart type selection
- Show interactive features (hover tooltips)

**Minute 6-8: Advanced Demo**
- Query 8: Complex multi-part question
- Demonstrate chat feature with 2-3 follow-ups
- Show how context is maintained

**Minute 8-9: Bonus Features**
- Quick CSV upload demo
- Show how it immediately becomes queryable

**Minute 9-10: Conclusion**
- Error handling example
- Architecture overview
- Future enhancements
- Q&A

## Tips for Effective Demo

1. **Prepare Queries**: Have queries ready to copy-paste
2. **Clear Cache**: Start with fresh browser to show loading states
3. **Check Backend**: Ensure backend is running before presentation
4. **Have Backup**: Screenshots of expected results in case of API issues
5. **Practice Timing**: Run through demo beforehand
6. **Highlight AI**: Point out when AI is making decisions (chart type, SQL generation)
7. **Show Code**: Briefly show backend prompt template
8. **Emphasize Security**: Mention SQL injection prevention

## Troubleshooting During Demo

If something goes wrong:

1. **API Error**: Have screenshot backup, explain the expected result
2. **Slow Response**: Mention this is due to AI processing, show loading state
3. **Wrong Chart Type**: Show details tab with SQL, explain it's still learning
4. **No Data**: Use this to demonstrate error handling feature

## Key Talking Points

- **Non-Technical Users**: Emphasize no SQL knowledge needed
- **Real-Time**: Instant dashboard generation
- **Flexible**: Works with any CSV data
- **Intelligent**: AI selects best visualization
- **Transparent**: Shows generated SQL for verification
- **Interactive**: Follow-up questions refine analysis
- **Secure**: Only allows SELECT queries
- **Scalable**: Can handle various data sources

## GitHub Repository Checklist

Before sharing repository:
- [ ] README.md with clear instructions
- [ ] .env.example files (no real keys)
- [ ] Sample data in database
- [ ] Requirements.txt with all dependencies
- [ ] Package.json with all dependencies
- [ ] Setup guide documentation
- [ ] Architecture documentation
- [ ] License file
- [ ] .gitignore configured properly
- [ ] Demo video or screenshots
