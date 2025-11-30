# Statistics and Reports Module

## General Description

The statistics module provides comprehensive visual analysis of workshop performance through interactive charts, metrics, and report export in multiple formats.

## Main View

### Advanced Filters

#### Filters Section

Expandable panel with filtering options:

**Period Selection**:

- Current month (default)
- Last 12 months (individual selection)
- Custom period (date range)

**Filter by User**:

- View all users
- Filter by specific user
- Displays user's full name

**Apply Filters Button**:

- Updates all charts and metrics
- Displays active period and filters

### Statistics Panels

#### Summary Cards (4 main ones)

1. **Total Repairs**

- Total number in the period

- Monthly percentage growth

2. **Total Revenue**

- Sum of completed repairs

- Cost-based estimate

3. **Total Customers**

- Customers registered in the period

- New vs. Recurring

4. **Completion Rate**

- Percentage of repairs completed

- Efficiency indicator

## Analysis Tabs

### Tab: General

#### Monthly Repair Chart (Bar Chart)

- Last 7 months displayed
- Three data series:

- Total repairs

- Completed

- Cancelled
- Interactive with tooltips

#### Weekly Activity Chart (Line Chart)

- Last 7 days
- Shows:

- Repairs started

- Repairs completed
- Daily comparison

#### Distribution by Equipment Type (Pie Chart)

- Top 5 appliance types
- Percentages of total
- Differentiated colors
- Click for details

### Tab: By Customer

Specific analysis by customer:

- Customers with the most services
- Average ticket per customer
- Frequent vs. occasional customers Occasional
- Geographic distribution (if applicable)

### Tab: By Technician

Individual Performance:

- Repairs per technician
- Average service time
- Individual completion rate
- Comparative efficiency

### Tab: Financial

Revenue Analysis:

- Revenue per period
- Average repair cost
- Revenue distribution by service type
- Revenue projection

## Export System

### General Export Section

#### Exportable Data Types

1. **Tickets**

- ID, customer, ID number, date

- User who created the ticket

- Ticket notes

2. **Repairs**

- ID, customer, appliance

- Model, repaired problem

- Start and end dates

- Current status

3. **Deliveries**

- ID, customer, delivery date

- User who delivered the item

- Amount paid
- Notes Delivery

4. **Clients**

- ID, name, registration number

- Contact phone numbers

- Registered user

- Registration date

#### Export Formats

- **PDF**: Printable document with formatted tables
- **Excel**: .xlsx file with tabulated data
- **Word**: Editable .docx document

#### Export Process

1. Select data type
2. Choose export format
3. Exported data respects applied filters (period, user)
4. Click "Export"
5. Automatic file download
6. File name includes date and type

### Reports by User Section

Specialized panel for analyzing individual activity:

#### Report Types

1. **Tickets by User**

- All tickets created by a specific user
- Includes customer information
- Displays user username

2. **Repairs by User**

- Repair Details Created

- Client and Work Date

- Associated Costs

3. **Deliveries by User**

- Deliveries made by the user

- Amounts collected

- Delivery Dates

#### Specific Filters for User Reports

- **Select User**: List of all active users
- **Date Range**: Custom period

- Start Date

- End Date
- **Report Type**: Dropdown with options
- **Format**: PDF, Excel, or Word

#### Using the User Report

1. Expand the "Reports by User" section
2. Select a specific user
3. Choose the report type
4. Define the date range (optional)
5. Select the export format
6. Click "Generate Report"
7. The file is downloaded with:

- Username in the filename

- Included period

- Specifically filtered data

## Detailed Charts

### Chart Features

All charts are interactive and offer:

- **Tooltips**: Information displayed on hover
- **Legends**: Explanation of colors and series
- **Responsive**: Adapts to screen size
- **Animations**: Smooth transitions on loading
- **Different Colors**: Professional palette

### Bar Chart (Monthly Repairs)

- X-axis: Months
- Y-axis: Number of repairs
- Bars grouped by category
- Grid for easy reading

### Line Chart (Weekly Activity)

- X-axis: Days of the week
- Y-axis: Quantity
- Smooth lines
- Marker points for each day

### Pie Chart (Equipment Distribution)

- Proportional segments
- Labels with percentages
- Vibrant, differentiated colors
- Side legend

### Area Chart (Revenue)

- Trend Visualization
- Shaded area under the curve
- Comparison of periods

## Dynamic Filtering

### Real-Time Update

- Filters affect:

- All summary cards

- All charts

- Data available for export

### Filter Persistence

- Filters persist when switching tabs
- Filters are reset only upon explicit clearing
- Visual indicator of active filters

## Mobile View

### Responsive Adaptation

On mobile devices:

- **Statistics cards**: Single-column view
- **Charts**: Optimized size for small screens
- **Tables**: Horizontal scrolling enabled
- **Filters**: Collapsible panel to save space
- **Export**: Buttons adapted to screen width

### MobileStatsView Component

Specialized mobile view with:

- Simplified tab navigation
- Compact yet readable charts
- Quick access to main functions

## Exported File Formats

### PDF

- **Title**: Report type and period
- **Table**: Data formatted with borders
- **Footer**: Generation date and page number
- **Font**: Arial or similar, legible size

### Excel

- **Sheet 1**: Tabulated data
- **Headers**: Bold
- **Format**: Dates and numbers correctly typed
- **Widths**: Columns automatically adjusted
- **Filters**: Enabled in the first row

### Word

- **Table**: Visible borders
- **Format**: Professional and clean
- **Styles**: Consistent throughout the document

## Best Practices

### For Administrators

- ✅ Review statistics weekly
- ✅ Compare similar periods for trend analysis
- ✅ Export monthly reports for archiving
- ✅ Analyze performance by technician regularly
- ✅ Identify the most common types of equipment
- ✅ Use data for decision-making

### For Report Generation

- ✅ Clearly define the analysis period
- ✅ Apply filters before exporting
- ✅ Verify that the exported data is correct
- ✅ Name files descriptively
- ✅ Archive reports monthly

## Tips

💡 **Period**: Use "Current Month" for daily tracking and "Custom" for specific analyses

💡 **Export**: Export to Excel for further analysis in spreadsheets

💡 **Filters**: Combine period + user filters for performance evaluations

💡 **Comparison**: Use monthly charts to identify seasonal trends

💡 **Reports by User**: Useful for staff evaluations and calculating Commissions

## Troubleshooting

### Charts are not displaying data

- **Cause**: No data in the selected period
- **Solution**: Expand the date range or switch to "All"

### Export error

- **Cause**: Empty data or overly restrictive filters
- **Solution**: Verify that there is data with the current filters

### The report per user is empty

- **Cause**: The user has not logged any activity in the period
- **Solution**: Verify the date range or select a different user

### Numbers do not match expectations

- **Cause**: Active filters are limiting the data
- **Solution**: Review the filters applied at the top
