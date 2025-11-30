# Delivery Module

## General Description

The delivery module manages the return of repaired equipment to customers, including payment and credit tracking.

## Main View

### Toolbar

#### New Delivery Button

- **Location**: Top right corner
- **Function**: Opens the form to register a new delivery
- **Permissions**: Available to Administrators and Reception

#### Search

- Real-time search by:

- Customer name

- Ticket number

- Appliance

#### Filters

- **Sort by**:

- Newest first (default)

- Oldest first

- By customer (A-Z)

- By ticket number
- **Payment status**:

- All deliveries

- Partially paid

- Fully paid

### Dashboard Statistics

Three cards with key metrics:

- **Total Deliveries**: Total number registered
- **Total Collected**: Sum of amounts paid
- **Today's Deliveries**: Appliances delivered today

### List Delivery

#### Delivery Card

Each card displays:

- **Ticket Number** associated with the delivery
- **Customer**: Name and phone number
- **Appliance**: Type delivered
- **Delivery Date**: When it was delivered
- **Amount Paid**: Full or partial payment
- **Payment Status**: Badge indicating if it is fully or partially paid
- **Delivery User**: Who made the delivery
- **Action Buttons**:

- View details

- Manage payments (if there is an outstanding balance)

- Delete (Administrators only)

## Create New Delivery

### Registration Form

#### Step 1: Select Ticket

1. Search for active tickets
2. Show tickets with completed repairs
3. View customer information
4. List of appliances on the ticket

#### Step 2: Select Appliance

1. List of appliances associated with the ticket
2. Show if they have already been delivered Registered
3. Select the equipment to be delivered

#### Step 3: Delivery Details

1. **Amount Paid** (\*)

- Numeric field

- Amount received at the time of delivery

- Can be full or partial

#### Step 4: Confirmation

- "Register Delivery" button

## View Delivery Details

### Full Details Mode

#### General Information

- **Associated Ticket**: Number and date
- **Customer**: Full name and contact information
- **Appliance**: Type, brand, model
- **Delivery Date**: When it was delivered
- **Delivered By**: User who made the delivery

#### Payment Status

- **Total Cost**: Sum of all equipment repairs
- **Amount Paid**: Total installments + initial payment
- **Outstanding Balance**: Difference to be collected
- **Status Badge**: Paid in full or With outstanding balance

#### Payment History

List of all payments made:

- Date and time of payment
- Payment amount
- User who registered
- Payment notes

#### Available Actions

- **Manage Payments**: Add new partial payments

## Payment Management

### Payment Options

Opens from the delivery details, showing:

#### Balance Summary

Three columns with:

- **Total Cost**: Sum of repairs
- **Amount Paid**: Total payments
- **Outstanding Balance**: Amount due

Badge indicating:

- ✅ Paid in Full (green)
- ⚠️ Payment in Process (yellow)

### Register New Payment

Form available if there is an outstanding balance:

1. **Payment Amount** (\*)

- Numeric Field

- Minimum: $0.01

- Maximum: Outstanding Balance

- Displays the maximum allowed amount

2. **Payment Notes** (optional)

- Observations

- Payment Method

- References

3. **Buttons**:

- Cancel

- Register Payment

### Payment History

Chronological list showing:

- Amount of each payment with a dollar sign icon
- Exact date and time of registration
- User who registered the payment
- Saved notes (if any)

### Automatic Behavior

- When a payment is registered, the balance is updated
- If the payment completes the total payment, the badge changes to "Paid in Full"
- The form is hidden when payment is complete
- Payments cannot be deleted or edited (financial integrity)

## Search and Filters

### Text Search

Find Deliveries by:

- Customer Name
- Ticket Number
- Appliance Type

### Filter by Payment Status

- **All**: View all deliveries
- **Partially Paid**: Only deliveries with an outstanding balance
- **Fully Paid**: Only fully paid deliveries

### Sorting

- **Newest First** (default)
- **Oldest First**
- **By Customer** (alphabetically)
- **By Ticket Number** (descending)

## Delete Delivery

### Important Considerations

**Deletion Process**:

1. Only Administrators can delete
2. Confirmation required via dialog
3. The appliance returns to its initial state

### Confirmation Dialog

- Displays delivery information
- Explains the consequences
- Options: Cancel / Confirm

## Statistics

### Total Deliveries

- Counter of registered deliveries based on applied filters
- Updates dynamically with searches and filters

### Total Collected

- Sum of all amounts paid
- Includes initial payments and installments
- Calculated in real time

### Today's Deliveries

- Counter of deliveries made today
- Useful for daily tracking

## Best Practices

### For Receptionists

- ✅ Verify the recipient's identity before delivery
- ✅ Explain the service guarantee
- ✅ Record the initial payment when creating the delivery

### For Administrators

- ✅ Regularly review deliveries with outstanding balances
- ✅ Follow up on overdue payments
- ✅ Verify that all installments are recorded
- ✅ Analyze the time between repair and delivery

## Tips

💡 **Payments**: Always record the initial payment or deposit when creating the delivery.

💡 **Installments**: Use the installment system for partial payments; it's more reliable than cash.

💡 **Tracking**: Review deliveries with outstanding balances daily.

💡 **Notes**: Document any observations about the equipment or the delivery.

## Troubleshooting

### I can't create a delivery.

- **Cause**: The ticket doesn't have any completed repairs.
- **Solution**: Complete the repairs associated with the ticket first.

### The appliance isn't showing up.

- **Cause**: You already have a registered delivery.
- **Solution**: Find the existing delivery in the list.

### Error registering a payment.

- **Cause**: The amount exceeds the outstanding balance.
- **Solution**: Check the maximum allowed amount shown on the form.
