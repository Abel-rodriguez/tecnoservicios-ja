# Home Appliances Module

## General Description

Manages the registration and tracking of all home appliances belonging to workshop customers.

## Main View

### Toolbar

#### Search

- Real-time search by:

- Appliance Name

- Location

- Customer Name

- Model

#### Available Filters

- **By Status**: Faulty / No Faults / All
- **By Date**: Today / This Week / This Month / All
- **Sort by**:

- Name A-Z / Z-A

- Newest / Oldest Date

- Customer

Faults First

#### Refresh Button

- Updates the appliance list
- Displays a confirmation message

### Statistics

Panel with key metrics:

- **Total Appliances**: Registered appliances
- **Faulty**: Appliances reporting problems
- **Working**: Appliances with no reported faults
- **New This Month**: Appliances registered this month

### Equipment List

#### Card Appliance

Each card displays:

- **Appliance Type**
- **Brand and Model**
- **Owner Information**:

- Customer Name

- Contact Phone Number
- **Current Status**:

- Status Badge

- Location
- **Action Buttons**:

- View Details

- Edit Information

- Delete (Administrators Only)

## View Appliance Details

### Details Modal

Displays:

- All technical information of the appliance
- Owner Information
- Current Status and Location
- Registration Date

## Edit Appliance

### Edit Form

1. Click "Edit" on the card or details page
2. Modify the necessary fields
3. Update location if changed
4. Save changes

### Editable Fields

- All technical information
- Status and Location
- **Not Editable**: Owner Customer

## Delete Appliance

### Process Deletion

#### Automatic Verification

The system checks:

- Are there any associated tickets?

- Are there any active repairs?

#### Case 1: No Dependencies

- Complete deletion of the record
- Confirmation required

#### Case 2: With tickets/repairs

- Deletes the saved information for that appliance only

### Confirmation Dialog

Displays:

- Equipment type and model
- Owner
- Warning about associated history
- Buttons: Cancel / Confirm

## Location Management

## Advanced Search

### By Equipment Type

Filter by specific categories

### By Customer

- View all equipment for a specific customer

### By Status

- **In Workshop**: Equipment currently in service
- **Delivered**: Equipment out of the workshop

## Best Practices

### For Receiving

- ✅ Record all equipment details upon receipt
- ✅ Note all accessories that come with the equipment
- ✅ Assign a clear location in The Workshop

### For Technicians

- ✅ Document problems encountered
- ✅ Update equipment status during repair

### For Administrators

- ✅ Keep the equipment type catalog updated
- ✅ Delete obsolete records

## Tips

💡 **Location**: Use a consistent location system in the workshop

💡 **Accessories**: List all accessories that came with the equipment

## Troubleshooting

### I can't find an appliance

- Check the applied filters
- Search by customer/owner
- Check "All" including delivered items
