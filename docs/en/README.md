# User Guide - Tecnoservicios J.A.

Welcome to the user guide for the Tecnoservicios J.A. Repair Management System.

## Contents

1. Introduction
2. System Modules
3. Guides by Module
4. Main Features

## Introduction

This system is designed to comprehensively manage all operations of an appliance repair shop, from customer registration to the final delivery of repaired equipment.

### User Roles

The system has three main roles with different access levels:

- **Administrator**: Full access to all functionalities, user management, system configuration, and advanced reports
- **Technician**: Access to repairs, status updates, and information queries
- **Receptionist**: Customer management, ticket creation, delivery registration, and basic information queries

## System Modules

1. **Dashboard** - Main panel with workshop status summary
2. **Customers** - Complete customer management
3. **Appliances** - Equipment registration and tracking
4. **Tickets** - Service order system
5. **Repairs** - Repair management Repair work
6. **Deliveries** - Delivery control with payment and credit system
7. **Inventory** - Spare parts and stock management (under development)
8. **Statistics** - Exportable analysis and reports
9. **Configuration** - System settings and user management

## Main Features

### Customer Management

- Complete registration with contact information
- Quick search by name or phone number
- Cascading deletion
- Field validation with business rules

### Appliance Management

- Equipment registration with detailed information
- Automatic linking with customers
- Location and fault tracking
- Filtering by customer, status, and date

### Ticket System

- Creation of Service Orders
- Linking with customer and appliances
- Status tracking
- Viewing complete details

### Repair Management

- Recording repair jobs
- Linking with tickets
- Cost tracking
- Status updates
- Advanced filtering

### Inventory Control

- Product and category management
- Basic stock control
- Spare parts registration

### Delivery System

- Recording deliveries with ticket information
- Payment system with partial payments
- Automatic balance calculation
- Complete payment history

### Statistics and Reports

- Monthly and weekly repair graphs
- Filters by date and user
- Export to PDF, Excel, and Word
- Individual reports per user

## Navigation

### Dashboard

Use the left sidebar menu to access the different modules. The menu can be collapsed to save screen space.

### Mobile

- Access the menu using the hamburger button (☰) in the upper left corner
- Adaptive interface optimized for touchscreens

## Cross-Functional Features

### Global Search

Most modules include:

- Real-time search
- Multiple combinable filters
- Customizable sorting

### Permissions and Security

- Role-based access control
- Smart deletion with soft delete
- Data integrity protection
- Form field validation

### Module Integration

Modules are interconnected:

- Customers → Appliances → Tickets → Repairs → Deliveries
- All → Statistics and Reports

## Special Features

### Smart Soft Delete

The system protects data integrity:

- If a customer has tickets, they are not physically deleted
- Records marked as "deleted" do not appear in normal searches but Maintain relationships
- Protects transaction history

### Installment System

Partial Payment Management:

- Registers multiple installments per delivery
- Automatically calculates balances
- Complete payment history
- Protects financial integrity

### Form Validation

- Required fields clearly marked
- Real-time validation
- Descriptive error messages
- Prevention of inconsistent data

## General Tips

💡 **Filters**: Use multiple filters combined for more precise searches

💡 **Search**: Search is real-time; you don't need to press Enter

💡 **Updates**: Use the refresh button (🔄) when you need updated data

💡 **Export**: In Statistics, you can export data in various formats

💡 **Validation**: Pay attention to validation messages when filling out forms

## General Troubleshooting

### The system is slow

- Refresh the page (F5)
- Clear your browser cache
- Check your internet connection

### I don't see recent data

- Use the refresh button (🔄) in the Module
- Verify that no active filters are limiting the results

### Error saving changes

- Verify that all required fields (\*) are completed
- Review the validation messages in red
- Ensure you have permissions for the operation
- Contact the administrator if the error persists

### Record not found

- Check the applied filters
- The record may have been deleted (soft delete)
- Use the search with different terms

## Support

For technical support or questions about using the system:

- Contact the system administrator
- Review this guide for specific functionalities
- Consult the individual guides for each module

## Updates

This guide reflects the current state of the system and will be updated as new functionalities are added.

**Last Update**: 2025-11-28
**System Version**: 1.0.0
