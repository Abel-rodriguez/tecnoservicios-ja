# Offline Mode

## General Description

Offline Mode allows you to continue using the system when the internet connection is unstable or unavailable. Data is stored locally and automatically synchronized when the connection is restored.

## Main Features

### Local Storage

- Data is saved in the device's browser
- Works offline
- Automatic synchronization upon reconnection
- Smart cache of frequently accessed data

### Status Indicators

- **Green icon**: Connected - Active synchronization
- **Orange icon**: Offline - Working locally
- **Red icon with number**: Changes pending synchronization

### Information Banner

When working offline, you will see a yellow banner at the top indicating:

- Connection status
- Number of pending changes
- Button to force manual synchronization

## Available Offline Functionalities

### Read Operations (Always Available)

- View customers
- View tickets
- Review repairs
- View deliveries
- View inventory
- Review appliances

### Write Operations (According to Configuration)

#### Read-Only Mode (Default)

- No modifications allowed
- Information viewing only
- Ideal for on-site review
- No risk of conflicts

#### Read/Write Mode

> ⚠️ **Only administrators can enable this option**

Allows:

- Creating new records
- Modifying existing records
- Deleting records
- All operations are saved locally

## Offline Mode Settings

### Accessing Settings

1. Go to **Settings** (side menu)
2. Click on the **Offline** tab
3. You will see the configuration options

## Data Synchronization

### Automatic Synchronization

The system automatically synchronizes when:

- An internet connection is detected
- 5 minutes have passed since the last attempt
- The user navigates between pages
- The application is opened

### Manual Synchronization

1. Click on the synchronize button (in the offline banner)
2. Or go to **Settings > Offline**
3. Click on "Sync Now"
4. Wait for confirmation of complete synchronization

### Synchronization Priority

1. **Creations**: New records first
2. **Updates**: Modifications next
3. **Deletions**: Deleted records last

## Conflict Resolution

### What is a Conflict?

This occurs when:

- You modify a record offline
- Another user modifies the same record online
- Both changes reach the server

### Conflict Detection

The system will alert you when it detects:

- Concurrent changes to the same record
- Deletions of modified records
- Modifications of deleted records

### Manually Resolving Conflicts

When the conflict dialog appears:

1. **Review both versions**:

- **Local Version**: Your offline changes

- **Server Version**: The other user's changes

2. **Select an option**:

- **Keep Local**: Overwrites the server's changes with yours

- **Keep Server**: Discards your changes, keeps the server's changes

- **Manual Review**: Combines both changes (when possible)

3. **Confirm the resolution**

4. The record is synchronized with the chosen version

> 💡 **Tip**: If you are unsure, Contact the other user before resolving the conflict.

## Cache Management

### View Cache Status

In **Settings > Offline**:

- **Space Used**: Amount of storage used
- **Records Stored**: How much data is cached
- **Last Sync**: When the last update was

### Clear Cache

#### Selective Clearing

1. Go to **Settings > Offline**
2. Select the module to clear
3. Click "Clear module cache"
4. Confirm the action

#### Full Clearing

1. Go to **Settings > Offline**
2. Click "Clear all cache"
3. **WARNING**: Unsynchronized changes will be lost
4. Confirm by typing "CLEAR"

> ⚠️ **CRITICAL**: Before clearing, make sure all changes are synchronized.

### Update Cache

Forces the download of fresh data from the server:

1. Click on "Update Cache"
2. The system downloads the latest data
3. The local cache is overwritten (without losing pending changes)

## Common Use Cases

### Field Technician

**Scenario**: Performing repairs without internet access

1. **Before leaving**:

- Enable offline mode

- Activate "Allow offline modifications"

- Sync the latest data

- Verify that you have the day's tickets

2. **On-site**:

- Check customer information

- Register repairs

- Update statuses

- Take notes

3. **Upon returning**:

- Connect to Wi-Fi

- Automatically sync

- Verify that everything has synced

- Resolve any conflicts that arise

### Receptionist with Unstable Internet

**Scenario**: Customer service with intermittent connection

1. Enable offline mode in "Read Only"

2. Check customer information and tickets

3. When creating/editing is needed, wait for a connection

4. Or temporarily enable offline modifications

### Rural Area without Coverage

**Scenario**: Branch in an area without reliable internet

1. **Initial Configuration**:

- Enable full offline mode

- Enable offline modifications

- Configure high limits (300-500 records)

- Activate all necessary modules

2. **Daily Use**:

- Works normally

- The system saves everything locally

- At the end of the day, Connect to the internet

- Sync all changes

3. **Maintenance**:

- Sync at least once a day

- Clear cache weekly

- Check storage space

## Best Practices

### Preparation

1. **Before Going Offline**:

- Sync all changes

- Update the cache with fresh data

- Verify you have all the necessary data

- Briefly test offline access

2. **Planning**:

- Identify which modules you will need

- Activate only what is necessary

- Configure appropriate limits

- Document your configuration

### During Offline Use

1. **Create Complete Logs**:

- Fill in all possible fields

- Avoid references to undownloaded data

- Take detailed notes

2. **Manage Changes**:

- Limit modifications to critical logs

- Avoid editing the same logs as other users

- Document important changes

3. **Monitor Status**:

- Check how many changes you have pending

- Verify the Available space

- Try to sync whenever possible

### During Syncing

1. **Preparation**:

- Connect to a stable Wi-Fi network

- Close other resource-intensive applications

- Be patient during the sync process

2. **Verification**:

- Confirm that the counter reaches zero

- Check that all records have been synced

- Look for error messages

3. **Troubleshooting**:

- If there are conflicts, resolve them immediately

- If syncs fail, try again

- Contact support if errors persist

## Known Limitations

### Features Not Available Offline

- System auditing
- Real-time statistics
- Data export
- User management
- System configuration
- Complex searches with joins

### Technical Limitations

- **Storage**: Maximum 500 records per module
- **Size**: Depends on the browser (generally 5-50 MB)

### Performance Considerations

- More records = longer initial load time
- Synchronization may take several minutes
- The browser may slow down with a lot of data

## Troubleshooting

### Synchronization Not Working

1. Check your internet connection
2. Close and reopen the application
3. Try manual synchronization
4. Check the browser console for errors
5. Contact support if the problem persists

### Recurring Conflicts

1. Coordinate work schedules with your team
2. Define who edits which records
3. Synchronize more frequently
4. Consider working in read-only mode

### Insufficient Space

1. Clear the cache of unused modules
2. Reduce record limits
3. Disable unnecessary modules
4. Clear browser data (be careful with pending changes)

### Data Loss

1. **Before clearing the cache:** Sync everything
2. **Do not close the browser** during synchronization
3. **Back up** critical data
4. **Export important reports** regularly

## Important Notes

> 💡 **Performance**: Offline mode works best on modern devices with ample storage.

> ⚠️ **Security**: Offline data is stored in the browser. Use your device password and do not share your session.

> 🔒 **Privacy**: Offline data remains on your device until you delete it or clear the cache.

> 🚀 **Productivity**: Offline mode increases loading speed by storing data locally, even with a good connection.

> 📱 **Mobile**: Offline mode is especially useful on tablets and smartphones for fieldwork.
