# Configuration Module

## General Description

Allows you to customize the system according to the workshop's needs and manage users and permissions.

## Settings Sections

### My Profile

Current User's Personal Information:

- **Personal Data**:

- First Name
- Last Name
- Username
- Email
- Assigned Role

- **Change Password**:

- Current Password (required)
- New Password
- Confirm New Password
- Security Validation

### User Preferences

Customizing the Experience:

#### Theme

- **System Theme**:

- Light
- Dark
- System Default

#### Language

- **Interface Language**:

- Spanish (default)

- English
- Portuguese
- French

#### Visual Settings

- Automatic saving of preferences
- Immediate application of changes
- Synchronization across devices

### Company Information (Administrators Only)

Workshop Details:

- **Company Name**
- **Address**
- **Contact Phone Number**
- **Corporate Email**

### WhatsApp Settings (Administrators Only)

Messaging Integration:

- **WhatsApp API**:

- Access Token
- Business Phone Number
- App ID

- **Message Templates**:

- Equipment Login Message
- Repair Complete Notification
- Delivery Reminder
- Payment Request

- **Sending Settings**:

- Enable/Disable Automatic Notifications

- Allowed Sending Times

- Enabled Notification Types

### User Management (Administrators Only)

Full System User Management:

#### Create New User

1. Click on "New User"
2. Creation Form:

- **First Name** (\*): User's First Name

- **Last Name** (\*): User's Last Name

- **Username** (\*): To log in

- **Email** (\*): Email address

- **Password** (\*): Initial password

- **Role** (\*): Select role

- Administrator

- Technician

- Receptionist

3. Save user

#### User List

Table with all registered users showing:

- Full name
- Username
- Email
- Assigned role
- Status (Active/Inactive)
- Creation date
- Available actions

#### Edit User

- Modify personal information
- Change assigned role
- Update email
- Reset password

#### Delete User

- Confirmation required

## Role Management

### Administrator

Full access:

- User management
- Global system configuration
- Access to all modules
- Advanced reports
- Data export
- Configuration modification
- Record deletion

### Technician

Technical access:

- Repair management
- Update Status
- Record of completed jobs
- Inventory inquiry
- Spare parts usage
- Viewing assigned tickets
- Limited access to settings

### Reception

Operational access:

- Customer management
- Ticket creation
- Delivery log
- Repair inquiry
- Basic payment log
- Viewing information

## Best Practices

### For Administrators

- ✅ Review users regularly
- ✅ Assign roles based on actual functions
- ✅ Change passwords periodically
- ✅ Keep company information up to date
- ✅ Configure appropriate WhatsApp notifications
- ✅ Review user permissions frequently

### For All Users

- ✅ Use strong passwords
- ✅ Do not share credentials
- ✅ Log out when finished
- ✅ Keep personal information up to date
- ✅ Report security issues

## Tips

💡 **Roles**: Assign the minimum necessary role for each function

💡 **Permissions**: Review and update permissions when changing roles

💡 **Configuration**: Document important configuration changes

## Troubleshooting

### I can't access settings

- **Cause**: Insufficient permissions
- **Solution**: Only Admin has full access to settings

### Password change error

- **Cause**: Current password is incorrect or new password does not meet requirements
- **Solution**: Check current password and security requirements

### WhatsApp settings not working

- **Cause**: Invalid token or incorrect configuration
- **Solution**: Check API credentials and settings
