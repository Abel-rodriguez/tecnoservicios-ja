# System Audit Module

## General Description

The Audit module allows administrators to view and analyze all changes made to the system, providing complete traceability of operations.

## Main Features

### Log Display

- **Full History**: Record of all operations (INSERT, UPDATE, DELETE)
- **Detailed Information**: Each record includes:

- Exact date and time

- User who performed the action

- Affected table

- ID of the modified record

- User's IP address

- Browser User Agent

- Previous and new values ​​(when applicable)

### Advanced Filters

#### Filter by Table

Select the specific table you want to audit:

- Customers
- Appliances
- Tickets
- Repairs
- Deliveries
- Inventory
- Users
- Settings

#### Filter by Action

- **INSERT**: New records created
- **UPDATE**: Records modified
- **DELETE**: Records deleted

#### Filter by User

Filter the actions performed by a specific user for individual audits.

#### Filter by Date

Define a date range to narrow the search:

- Date from
- Date to

### Audit Statistics

The top panel displays:

- **Total Records**: Total number of audited events
- **Records Today**: Events that occurred today
- **Inserts**: Total number of records created
- **Updates**: Total number of modifications
- **Deletions**: Total number of records deleted

### Record Details

Clicking "View Details" on any record displays:

#### General Information

- Affected Table
- Action Performed
- Record ID
- Date and Time
- Responsible User
- IP Address
- User Agent

#### Comparison of Values

- **Previous Values**: Previous state of the record (in updates and deletions)
- **New Values**: Current state of the record (in inserts and updates)

## Export of Data

### Available Formats

- **PDF**: Portable document ideal for printing and archiving
- **Excel**: Spreadsheet for advanced analysis

### Export Options

#### Scope

- **Current Page**: Only records visible on the current page
- **All Filtered Data**: All records that meet the applied filters

#### Record Range

Define a specific range of records to export:

- From record N
- To record M
- Leave blank to export the entire selected range

#### Customizable Columns

Select which columns to include in the export:

- Date/Time
- User
- Table
- Action
- Record ID
- IP
- User Agent
- Previous Values
- New Values

### Export Process

1. Click the "Export" button
2. Select the format (PDF or Excel)
3. Define the scope (current page or all) (filtered)
4. Configure the record range (optional)
5. Select the columns to include
6. Click "Export"
7. The file will be downloaded automatically

## Common Use Cases

### Security Audit

1. Filter by suspicious user
2. Review all deletions
3. Verify access IPs
4. Export the report as a PDF

### Data Recovery

1. Search for deleted records by date
2. View previous values
3. Verify who performed the deletion
4. Recreate the record if necessary

### Activity Analysis

1. Filter by date range
2. Group by action type
3. Identify usage patterns
4. Export to Excel for detailed analysis

### Regulatory Compliance

1. Configure periodic exports
2. Archive audit logs
3. Maintain evidence of all changes
4. Comply with traceability regulations

## Best Best Practices

### Regular Review

- Review logs weekly
- Identify unusual activity
- Verify that only authorized users make critical changes

### Data Retention

- Logs are kept indefinitely
- Consider periodic exports to an external archive
- Free up space by deleting very old logs (if permitted by your policies)

### Security

- Only administrators have access to the audit module
- Audit logs cannot be modified or deleted
- All accesses to the module are also logged

### Trend Analysis

- Identify peak activity times
- Detect the most active users
- Analyze the most frequent types of operations
- Optimize workflows based on the data

## Limitations

- Audit logs cannot be modified or deleted by users
- The system automatically records all operations in the main tables
- Some internal system changes may not be recorded
- Auditing does not include SELECT queries (only data changes)

## Important Notes

> ⚠️ **Privacy**: Audit logs contain sensitive information. Ensure you comply with data protection laws when exporting or sharing this information.

> 💡 **Tip**: Use combined filters for more precise searches. For example: user + table + date range.

> 🔒 **Security**: Auditing is a fundamental tool for detecting unauthorized access or malicious changes to the system.
