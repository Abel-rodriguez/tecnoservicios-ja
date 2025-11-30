# User Management Module

## Overview

The User Management module allows administrators to create, modify, and manage system user accounts, assigning specific roles and permissions.

## System Roles

### Administrator (Admin)

**Full Permissions**:

- Full access to all modules
- User management
- System configuration
- Auditing and logs
- Advanced statistics
- Data export

### Technician

**Operational Permissions**:

- Create and edit tickets
- Register repairs
- Update appliance statuses
- View customers and equipment
- Register deliveries
- **CANNOT**:

- Delete records

- Manage users

- Access auditing

- Configure the system

### Receptionist

**Limited Permissions**:

- Create tickets
- Register customers
- View information
- **CANNOT**:

- Modify repairs

- Delete records

- Register deliveries

- Manage users

- Configure the system

## User Management

### Create New User

1. Click the "New" button Username
2. Complete the form:

- **Email**: Unique email address

- **Temporary Password**: Minimum 6 characters

- **First Name**: User's first name

- **Last Name**: User's last name

- **Username**: Unique identifier

- **Role**: Select Admin, Technician, or Receptionist

3. Click "Create User"

4. The user will receive a confirmation email

> 💡 **Tip**: The temporary password must be changed by the user upon their first login.

### View Users

#### Card View

Displays each user on an individual card with:

- Profile picture (or initials)
- Full name
- Email address
- Role with color badge
- Status (Active/Inactive)
- Quick actions

#### Table View

Compact list with columns:

- Username
- Email address
- Full name
- Role
- Status
- Actions

> ⚠️ **Note**: The email address cannot be changed once the user has been created. The user must create a new account if they need to change their email address.

### View User Details

Clicking "View Details" displays:

#### Personal Information

- Full Name
- Username
- Email
- User ID

#### Account Status

- Current Role
- Status (Active/Inactive)
- Registration Date
- Last Access

### Delete User

> ⚠️ **WARNING**: Deletion is permanent and irreversible.

1. Click the delete (trash) icon
2. Read the warning carefully
3. Confirm by typing the username
4. Click "Permanently Delete"

**Consequences**:

- The user's account is deleted
- Records created by that user are retained
- The audit trail is maintained for traceability
- The user will not be able to log in again

## Password Change

### As an Administrator

1. Access the user's details
2. Click "Reset Password"
3. The user will receive an email with a link
4. The link expires in 1 hour

### As a User

1. Go to your profile
2. Click "Change Password"
3. Enter your current password
4. Enter the new password (twice)
5. Save the changes

**Password Requirements**:

- Minimum 6 characters
- It is recommended to include numbers and special characters
- Do not use common passwords

## Best Practices

### Account Security

1. **Strong Passwords**: Require strong passwords from all users Users
2. **Periodic Review**: Regularly review active users
3. **Principle of Least Privilege**: Assign only the necessary permissions
4. **Immediate Deactivation**: Deactivate accounts of employees who leave the company
5. **Regular Audit**: Review access logs periodically

### Role Management

1. **Admin**: Only for trusted personnel requiring full access
2. **Technician**: For technical staff performing repairs
3. **Reception**: For staff who assist customers and create tickets
4. **Reassignment**: Adjust roles when responsibilities change

### Organization

1. **Clear Names**: Use real full names, not nicknames
2. **Corporate Emails**: Preferably company emails
3. **Documentation**: Keep a record of who has what permissions
4. **Communication**: Notify users about changes to their accounts

## Use Cases Common Procedures

### New Employee Onboarding

1. Create the account with the appropriate role
2. Generate a temporary password
3. Send credentials via a secure channel
4. Request a password change upon first login
5. Provide training on system usage

### Role Change

1. Identify the user
2. Edit their profile
3. Change their role
4. Notify the user
5. Verify they have the correct permissions

### Account Recovery

1. User forgot their password
2. Use "Password Reset" from the login screen
3. Or, as an admin, send a recovery link
4. User creates a new password
5. Verify they can log in

## Troubleshooting

### User Unable to Log In

1. Verify the account is active
2. Confirm the email address is valid
3. Verify the password is correct
4. Review audit logs for failed login attempts
5. Consider resetting the password

### Incorrect Permissions

1. Verify the assigned role
2. Confirm the role permissions
3. Log out and log back in
4. If the problem persists, contact technical support

### Duplicate User

- You cannot create two users with the same email address
- If you attempt to create a duplicate, you will receive an error
- Check if the user already exists before creating a new one

## Security Notes

> 🔒 **Critical**: Only administrators can access user management. This privilege should not be shared.

> ⚠️ **Important**: Role changes take effect immediately. Double-check before modifying the roles of active users.

> 🔐 **Compliance**: Maintain records of who has access to the system to comply with data protection regulations.
