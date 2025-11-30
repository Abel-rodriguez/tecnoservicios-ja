# Ticket Module (Service Orders)

## General Description

<<<<<<< HEAD
The ticket module is the core of the management system. A ticket represents a complete service order, from the moment the customer drops off equipment until it is returned repaired.
=======
The tickets module is the core of the management system. A ticket represents a complete service order, from when the customer enters equipment until it is delivered repaired.
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

## Main View

### Toolbar

#### New Ticket Button

<<<<<<< HEAD
- **Location**: Top right corner
=======
- **Location**: Upper right corner
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
- **Function**: Opens the form to create a new service order
- **Permissions**: Administrators and Reception

#### Quick Search
<<<<<<< HEAD

- **By Ticket Number**: Exact search
- **By Customer**: Name or phone number
- **By Equipment**: Type, brand, or model
- **By Status**: Filter by current status

=======

- **By ticket number**: Exact search
- **By customer**: Name or phone
- **By equipment**: Type, brand or model
- **By status**: Filter by current status

>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
### Ticket List

#### Ticket Card (Enhanced View)

Each card displays:

**Header**:

<<<<<<< HEAD
- **Ticket Number**: Unique identifier in #XXXX format
- **Status**: Badge with color according to status
- **Creation Date**: DD/MM/YYYY
=======
- **Ticket number**: Unique identifier with format #XXXX
- **Status**: Badge with color according to status
- **Creation date**: DD/MM/YYYY
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

**Customer Information**:

- Full name
<<<<<<< HEAD
- Contact phone number

**Equipment Information**:

- Appliance type with Icon
- Make and Model
=======
- Contact phone

**Equipment Information**:

- Appliance type with icon
- Brand and model
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
- Location

**Service Details**:

<<<<<<< HEAD
- Reported Problem

**Payment Status**:

- Total Amount
- Payments Made
- Outstanding Balance
- Payment Status Badge

**Quick Actions**:

- View Full Details
- Delete (Admin Only)
=======
- Reported problem

**Payment Status**:

- Total amount
- Payments made
- Outstanding balance
- Payment status badge

**Quick Actions**:

- View full details
- Delete (Admin only)
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

## Create New Ticket

### Creation Wizard (Step by Step)

#### Step 1: Select Customer

**Option A: Existing Customer**

1. Search field with autocomplete
<<<<<<< HEAD
2. Enter name or phone number
3. Select from the list of suggestions
4. Customer information is automatically loaded

**Option B: New Customer**

1. Click on "Create new customer"
2. Integrated mini-form:

- First Name (\*)
- Last Name (\*)

- Phone Number (\*)

=======
2. Type name or phone
3. Select from suggestions list
4. Customer information loads automatically

**Option B: New Customer**

1. Click "Create new customer"
2. Integrated mini-form:
   - Name (\*)
   - Last name (\*)
   - Phone (\*)
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
3. Save and continue

#### Step 2: Appliances

**Option A: Existing Customer Equipment**

<<<<<<< HEAD
1. List of selected customer equipment
2. Select one or more pieces of equipment
3. Click "Add to Ticket"

**Option B: New Equipment**

1. Click "Register New Equipment"
2. Quick Form:

- Appliance Type (\*)

- Model (\*)

3. Add to Ticket

**Managing Multiple Appliances**:

- Add multiple appliances to the same ticket
- ​​Indicate a specific problem for each appliance
- Assign a location in a different workshop
=======
1. List of selected customer's equipment
2. Select one or multiple devices
3. Click "Add to ticket"

**Option B: New Equipment**

1. Click "Register new equipment"
2. Quick form:
   - Appliance type (\*)
   - Model (\*)
3. Add to ticket

**Multiple Equipment Management**:

- Add multiple appliances to same ticket
- Indicate specific problem for each
- Assign different workshop location
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

#### Step 3: Service Details

1. **Reported Problem** (\*)
<<<<<<< HEAD

- Large text field
- Describe the problem in detail

- What the customer is reporting

- Maximum 500 characters

2. **Location**

- Facilitates locating the equipment

=======

   - Wide text field
   - Describe problem in detail
   - What the customer reports
   - Maximum 500 characters

2. **Location**
   - Facilitates equipment location

>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
Buttons:

- **Back**: Edit information
- **Save**: Create the ticket
- ​​**Save and Create Repair**: Continue to the repairs module

### After Creating Ticket

Available options:

1. **View created ticket**: Go to details
2. **Create another ticket**: Continue registering

## View Ticket Details

<<<<<<< HEAD
### Full Details Mode
=======
### Full Details Modal
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

#### Tab: General Information

**Customer Section**:

- Full name
<<<<<<< HEAD
- Contact phone numbers
=======
- Contact phones
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

**Equipment Section**:

For each appliance:

<<<<<<< HEAD
- Type, brand, and model
- Specific problem reported
=======
- Type, brand and model
- Specific reported problem
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
- Location

**Ticket Status Section**:

<<<<<<< HEAD
- Current status (color-coded)
=======
- Current status with color
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
- Creation date

#### Tab: Repairs

List of all associated repairs:

- Status of each repair
- Responsible technician
<<<<<<< HEAD
- Diagnosis performed
=======
- Diagnosis made
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
- Work performed
- Parts used
- Individual costs
- Start and end dates

<<<<<<< HEAD
#### Tab: Payments and Payments
=======
#### Tab: Payments and Deposits
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

**Financial Summary**:

- Total repair cost
- Payments made
- Outstanding balance
- Payment due date

## Advanced Search and Filters

### Combined Filters

Combine multiple filters:

- Status + Date
- Technician + Priority
- Customer + Payment status
- Date + Status + Technician

### Sorting

- Most recent first
- By priority
- By delivery date (next first)
- By amount (highest to lowest)
- By days in workshop

## Best Practices

### For Receptionists

- ✅ Describe the reported problem in detail
- ✅ Explain the process and estimated time
- ✅ Update the customer on any important changes

### For Technicians

- ✅ Update ticket status regularly
- ✅ Communicate the need for spare parts immediately
- ✅ Test the equipment before marking it as "Repaired"

### For Administrators

- ✅ Track tickets with pending payments
- ✅ Analyze service times by equipment type
- ✅ Balance workload among technicians
- ✅ Maintain communication with customers regarding delayed tickets

## Tips

💡 **Communication**: Keep the customer informed of progress

💡 **Follow-up**: Review tickets nearing their due date daily

## Troubleshooting

### I can't create a ticket

- Verify that you have selected a customer
- Ensure you have at least one appliance
- Complete all required fields (\*)

### The ticket status is not changing

- Verify user permissions
- Some statuses require completing previous actions
- Consult with the administrator
