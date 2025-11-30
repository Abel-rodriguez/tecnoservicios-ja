# Dashboard - Main Panel

## General Description

<<<<<<< HEAD
The Dashboard is the system's main page, providing a quick overview of the repair shop's current status.
=======
The Dashboard is the main page of the system that provides a quick overview of the current state of the repair shop.
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

## Dashboard Components

### 1. Status Cards

At the top of the dashboard, you will find four cards with key statistics:

#### Pending Repairs

- Total number of repairs in progress
- Visual indicator with a clock icon
- Shows repairs that have not yet been completed

#### Completed Repairs

<<<<<<< HEAD
- Number of repairs completed
- Visual indicator with a checkmark icon
- Repairs with a completion date
=======
- Number of finished repairs
- Visual indicator with check icon
- Repairs that already have a completion date
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

#### Active Clients

- Total number of clients registered in the system
- Visual indicator with a user icon
- Includes all clients with services

#### Overdue Repairs

- Equipment that needs immediate attention
- Visual indicator with an alert icon
- Marks repairs that require urgent follow-up

### 2. Interactive Calendar

Monthly calendar system with event and holiday management:

#### Calendar Features

<<<<<<< HEAD
- **Monthly View**: Navigate between months using arrows
- **Selection of Days**: Click View your events on any day
- **Visual Indicators**:

- Blue dot: Days with personal events

- Red dot: Holidays

- Highlighted day: Currently selected day

#### Event Management

- **Add Events**: Click the "+" button next to a selected day

- **Event Fields**:

- Title (required)

- Time (optional)

- Description (optional)

- **Delete Events**: Click the X button next to the event
=======
- **Monthly view**: Navigate between months using arrows
- **Day selection**: Click any day to view its events
- **Visual indicators**:
  - Blue dot: Days with personal events
  - Red dot: Holidays
  - Highlighted day: Currently selected day

#### Event Management

- **Add events**: Click the "+" button next to a selected day
- **Event fields**:
  - Title (required)
  - Time (optional)
  - Description (optional)
- **Delete events**: Click the X button next to the event
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

#### Automatic Holidays

- Automatic country detection based on time zone

- Loading national holidays from an external API (Nager.Date)

- Synchronization with local database
- Identification of holidays and bank holidays
<<<<<<< HEAD
- Displays the detected country code (e.g., VE, US, ES)
=======
- Shows detected country code (e.g., VE, US, ES)
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

### 3. Quick Actions

Shortcut buttons to common functions:

<<<<<<< HEAD
- **New Repair**: Opens the form to register a New Repair
=======
- **New Repair**: Opens the form to register a new repair
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
- **New Client**: Redirects to the client module for registration

### 4. Recent Repairs

List of the latest registered repairs:

- Basic information for each repair (client, equipment, status)
- Visual status indicator
- Button to view full details in the repairs module
- Direct link to view all repairs

### 5. Recent Deliveries

List of the latest scheduled deliveries:

- Delivery date
- Client and equipment
- Delivery status
- Button to access the full deliveries module

## Update Controls

### Refresh Button

<<<<<<< HEAD
- Located in the top section
=======
- Located in the upper section
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
- Updates all dashboard data
- Clears the query cache if necessary

### Error Handling

- Clear error messages when there are problems loading data
- Option to automatically retry loading
- Button to clear the cache in case of persistent problems

## Internationalization

<<<<<<< HEAD
The system supports multiple Languages:
=======
The system supports multiple languages:

- **Spanish** (es)
- **English** (en)
- **French** (fr)
- **Portuguese** (pt)
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f

- Spanish (es)
- English (en)
- French (fr)
- Portuguese (pt)

All calendar, event, and holiday text is automatically translated according to the selected language.

## Navigation

### From Dashboard

- Click on status cards to filter by category
- Quick action buttons to create new records
- List of recent repairs with direct access to details
- Quick access to the full module from each section

## Mobile Version

On mobile devices:

<<<<<<< HEAD
- Vertically stacked cards for better viewing
- Calendar adapted for touchscreens
=======
- Cards stacked vertically for better viewing
- Calendar adapted for touchscreen
>>>>>>> fad9603051b35c83f3eb83c4d0b5ca25543daa2f
- Quick actions optimized for mobile
- Lists with optimized scrolling
- Simplified navigation
