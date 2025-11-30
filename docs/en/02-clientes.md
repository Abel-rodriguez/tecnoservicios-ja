# Customer Module

## General Description

The customer module allows you to manage all customer information for the workshop, including contact details and service history.

## Main View

### Toolbar

#### New Customer Button

- **Location**: Top right corner
- **Function**: Opens the form to register a new customer
- **Permissions**: Available to Administrators and Reception

#### Search Bar

- **Location**: Top, center
- **Functionality**: Real-time search by:

- Customer Name

- Phone

- Email

- Address

#### Filters

- **Status**: Active / Inactive / All
- **Sort by**:

- Most recent

- Name A-Z

- Name Z-A

- Most tickets

### Statistics

Top panel with key metrics:

- **Total Customers**: Total number of registered customers
- **Active Customers**: Customers with tickets or repairs in progress
- **New this month**: Customers registered in the current month
- **Return Rate**: Percentage of Recurring Customers

### Customer List

#### Customer Card

Each card displays:

- **Full Name** of the customer
- **Contact Information**:

- Primary Phone Number
- **Action Buttons**:

- View Details

- Edit Information

- Delete (Administrators Only)

#### Delete Button

- **Location**: Top right corner of each card
- **Icon**: Trash (Trash2)
- **Behavior**:

- Displays a confirmation dialog

- If the customer has associated tickets, it searches for them and performs a cascade deletion

- If there are no related tickets, it deletes the customer's data

## Create New Customer

### Registration Form

#### Required Fields

1. **First Name** (\*)

- Customer's first name

- Minimum 2 characters

- No numbers allowed

- Maximum 100 characters

2. **Last Name** (\*)

- Customer's Last Name
- Minimum 2 characters
- No numbers allowed
- Maximum 100 characters

3. **Phone Number** (\*)
- Primary phone number
- Automatic format validation

#### Optional Fields

1. **Secondary Phone Number**
- Alternate contact number

## View Customer Details

### Details Modal

Displays complete customer information:

- Complete personal details
- Contact information
- Registration date
- Saved notes

## Edit Customer

### Edit Form

1. Click the "Edit" button on the card or in details
2. Modify the necessary fields
3. Save changes

### Editable Fields

- All fields in the creation form
- The primary phone number cannot be left blank

## Delete Customer

### Deletion Process

1. Click the delete button (top corner) (right)
2. Confirm in the dialog box
3. Client permanently deleted

### Deletion Confirmation

- **Title**: "Delete client?"

- **Description**: Explains the consequences of the action
- **Options**:

- Cancel (right-click)

- Confirm deletion (delete button)

## Advanced Search

### Available Filters

### Sorting

Sorting Options:

- Alphabetical (A-Z / Z-A)
- Newest first
- Oldest first
- Highest number of tickets

## Best Practices

### For Receptionists

- ✅ Check if the client already exists before creating a new one
- ✅ Keep contact information up to date

### For Administrators

- ✅ Periodically check for duplicate clients
- ✅ Verify the quality of recorded data

## Tips

💡 **Quick Search**: Use the search bar instead of scrolling to find clients

💡 **Update**: Ask clients to update their contact information on each visit

## Troubleshooting

### I can't find a client

- **Cause**: Filters applied or inactive client
- **Solution**: Review filters and use "Show all"