# Repair Module

## General Description

The repair module manages the technical work performed on each device. A repair is always associated with a ticket and includes the diagnosis, work performed, parts used, and costs.

## Main View

### Toolbar

#### New Repair Button

- **Location**: Top right corner
- **Function**: Starts the process of creating a new repair
- **Permissions**: Administrators and Technicians

#### Search

- By associated ticket number
- By customer
- By appliance type
- By repair status

### Repair List

#### Repair Card

Each card displays:

**Header**:

- **Repair status** with color badge
- **Start date**

**Equipment Information**:

- Appliance type with icon
- Make and model
- Location in workshop

**Customer Information**:

- Owner's name
- Contact phone number

**Technical Details**:

- Diagnosis (summary)
- Assigned technician with avatar
- Visual progress (progress bar) (Progress)

**Costs**:

- Labor
- Parts
- Total

**Actions**:

- View full details
- Edit repair
- Add parts
- Mark as completed
- Delete

## Create New Repair

### Step 1: Select Ticket

**From an Existing Ticket**

1. Click on "New Repair"
2. Search and select ticket
3. View equipment information
4. Continue to the form

### Step 2: Diagnosis

1. **Technical Diagnosis** (\*)

- Large text field

- Describe identified problem

- Root cause of failure

- Status of main components

- Maximum 1000 characters

2. **Needed Parts**

- Inventory search

- List of required parts

- Check availability

- Estimated cost

### Step 3: Quote

1. **Labor Cost** (\*)

- Numeric field

- Based on standard or custom rates

- Can include estimated hours

2. **Spare Parts Cost**

- Automatically calculated from inventory

- Editable if there are special prices

- Total cost of parts

### Step 4: Confirmation

- Complete repair summary
- Verify costs
- Start repair

## View Repair Details

### Full Details Mode

#### Tab: General Information

**Associated Ticket Section**:

- Ticket number
- Customer
- Equipment entry date

**Equipment Section**:

- Type, make, and model
- Location

### Automatic Status Updates

The system automatically changes the status on certain events:

- Upon entering the module: → "In Diagnosis"
- Upon adding diagnosis and costs: → "Estimate"
- Upon marking all jobs as complete: → "Repaired"

## Edit Repair

## Delete Repair

1. Confirmation required
2. Permanent deletion; the appliance returns to its initial state
3. Audit entry

## Spare Parts Management

### Add Spare Part from Inventory

1. In repair details: "Add Spare Part"
2. Search field:

- By code

- By name

- By category

3. Select spare part
4. Specify quantity
5. Check stock availability
6. Confirm addition

### Spare Part Not Available

If the spare part is not in inventory:

1. "Add external spare part" option
2. Quick form:

- Spare part name

- Supplier

- Cost

- Quantity

3. Does not affect internal inventory
4. Registered as "External"

## Testing and Verification

### Before Marking as Completed

Checklist:

- ☑️ All jobs recorded
- ☑️ Spare parts Documented
- ☑️ Equipment tested and functional
- ☑️ Cleaning performed

### Testing Process

1. Perform functional tests
2. Verify that the original problem was resolved
3. Test all equipment functions
4. Document results
5. Add test photos
6. Mark as "Repaired"

## Best Practices

### For Technicians

- ✅ Thoroughly document the diagnosis
- ✅ Record activities in real time
- ✅ Verify quality before completion
- ✅ Test all equipment functions
- ✅ Clean the equipment before delivery

### For Administrators

- ✅ Balance workload
- ✅ Verify costs vs. Budgeting
- ✅ Analyze most frequently used spare parts
- ✅ Monitor warranty claims
- ✅ Evaluate customer satisfaction

### For Receiving

- ✅ Communicate status to the customer regularly
- ✅ Notify when cost approval is needed
- ✅ Notify when ready for delivery
- ✅ Explain the warranty upon delivery

## Tips

💡 **Diagnosis**: Invest time in a thorough diagnosis to avoid surprises

💡 **Communication**: Keep the customer informed about progress

💡 **Spare Parts**: Verify availability before promising dates

💡 **Testing**: Test thoroughly before marking as complete

💡 **Warranty**: Be clear about what the warranty covers

## Troubleshooting

### I can't add a part

- Verify that the part is in stock
- Confirm that stock is available
- If it's an external part, use the corresponding option

### Error marking as completed

- Check the checklist
- Ensure you have recorded diagnoses and jobs
- Confirm that there is at least one part or activity
