# Installation Guide - Tecnoservicios J.A.

This guide will help you install and configure the Tecnoservicios J.A. repair management system from scratch.

## Table of Contents
- [Prerequisites](#prerequisites)
- [1. Supabase Setup](#1-supabase-setup)
- [2. Database Installation](#2-database-installation)
- [3. Netlify Deployment](#3-netlify-deployment)
- [4. Custom Domain Configuration](#4-custom-domain-configuration)
- [5. First Steps](#5-first-steps)

---

## Prerequisites

Before starting, make sure you have:

- A GitHub account (free)
- A Supabase account (free)
- A Netlify account (free)
- (Optional) A custom domain if you want to use your own URL

---

## 1. Supabase Setup

### 1.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **"New Project"**
3. Fill in the details:
   - **Name**: `tecnoservicios-ja` (or your preferred name)
   - **Database Password**: Save this password in a secure place
   - **Region**: Select the region closest to your users
   - **Pricing Plan**: Free tier is enough to start
4. Click **"Create new project"** and wait 2-3 minutes

### 1.2 Get Credentials

Once the project is created:

1. Go to **Settings** → **API** in the sidebar
2. Copy and save these values:
   - **Project URL**: `https://yourproject.supabase.co`
   - **anon public key**: A long key starting with `eyJ...`
   - **service_role key**: Another long key (keep this secret!)

---

## 2. Database Installation

### 2.1 Run the Export Script

The project includes a complete SQL script in `supabase/export/database_export.sql` that creates all necessary structure.

1. In your Supabase project, go to **SQL Editor**
2. Click **"New Query"**
3. Copy the complete content of the `database_export.sql` file from the project
4. Paste it into the Supabase SQL editor
5. Click **"Run"** (may take 1-2 minutes)
6. Verify there are no errors in the console

### 2.2 Verify Installation

1. Go to **Table Editor** in Supabase
2. You should see all these tables:
   - `profiles` - User profiles
   - `cliente` - Clients
   - `electrodomesticos` - Equipment
   - `ticket` - Service tickets
   - `reparacion` - Repairs
   - `reparacion_detalle` - Repair details
   - `entregas` - Completed deliveries
   - `productos_inventario` - Inventory
   - And more...

### 2.3 Create Initial Admin User

The script already includes a default admin user:
- **Email**: `admin@tecnoservicios.com`
- **Username**: `admin_ja`

To access, you need to configure authentication:

1. Go to **Authentication** → **Email Templates** in Supabase
2. Customize email templates (optional)
3. Go to **Authentication** → **Users**
4. Click **"Invite User"**
5. Enter the admin email
6. The user will receive an email to set their password

### 2.4 Configure Row Level Security (RLS)

The script automatically configures RLS policies. To verify:

1. Go to **Authentication** → **Policies**
2. Verify that each table has active policies
3. Policies are designed for three roles:
   - **admin**: Full access
   - **tecnico**: Access to technical functions
   - **recepcion**: Basic management access

---

## 3. Netlify Deployment

### 3.1 Connect Repository

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **"Add new site"** → **"Import an existing project"**
3. Select **GitHub** and authorize Netlify
4. Search for your `tecnoservicios-ja` repository
5. Click the repository to select it

### 3.2 Configure Environment Variables

In site configuration:

1. Go to **Site settings** → **Environment variables**
2. Click **"Add a variable"** and add:

```
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

⚠️ **Important**: Replace values with those you copied from Supabase in step 1.2

### 3.3 Configure Build

In build configuration:

- **Base directory**: (leave empty)
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: (leave empty)

### 3.4 Deploy

1. Click **"Deploy site"**
2. Netlify will start building your site (takes 2-5 minutes)
3. Once complete, you'll see a link like: `https://random-name-123456.netlify.app`

### 3.5 Verify Deployment

1. Click your site link
2. You should see the login page
3. Try logging in with the admin user you created
4. If there are issues, check logs in **Deploys** → **Deploy log**

---

## 4. Custom Domain Configuration

### 4.1 Set Up Domain in Netlify

If you have your own domain (example: `mycompany.com`):

1. In your Netlify site, go to **Domain settings**
2. Click **"Add custom domain"**
3. Enter your domain: `mycompany.com`
4. Netlify will show the necessary DNS records

### 4.2 Configure DNS Records

In your domain provider's panel (GoDaddy, Namecheap, etc.):

1. Find the **DNS** or **DNS Management** section
2. Add an **A** record with these values:
   - **Type**: A
   - **Name**: @ (or leave empty)
   - **Value**: The IP Netlify gave you
   - **TTL**: 3600 (or automatic)

3. For www subdomain, add a **CNAME** record:
   - **Type**: CNAME
   - **Name**: www
   - **Value**: `your-site.netlify.app`
   - **TTL**: 3600

### 4.3 Wait for Propagation

1. DNS changes can take 24 to 48 hours
2. You can verify at [whatsmydns.net](https://www.whatsmydns.net/)
3. Netlify will automatically configure SSL certificate (HTTPS)

### 4.4 Configure HTTPS

1. Go to **Domain settings** → **HTTPS**
2. Netlify will automatically activate **Let's Encrypt certificate**
3. Wait a few minutes and your site will have HTTPS

---

## 5. First Steps

### 5.1 First Login

1. Go to your domain (example: `https://mycompany.com`)
2. Enter admin credentials:
   - **Username**: `admin_ja`
   - **Password**: The one you set when creating the user
3. You should see the main Dashboard

### 5.2 Configure Company

1. Go to **Settings** → **Company**
2. Fill in the details:
   - Company name
   - Tax ID
   - Address
   - Phone
   - Contact email
3. Save changes

### 5.3 Create Additional Users

1. Go to **Settings** → **Users**
2. Click **"New User"**
3. Fill in the details:
   - First and Last Name
   - Email
   - Username
   - Role (admin/tecnico/recepcion)
4. User will receive an email to set their password

### 5.4 Configure Inventory (Optional)

If you'll use the inventory module:

1. Go to **Inventory** → **Categories**
2. Create categories for your products (e.g., "Parts", "Tools")
3. Go to **Inventory** → **New Product**
4. Add your initial products

### 5.5 Configure Repair States

The system already includes default states:
- Pending
- In Diagnosis
- Waiting for Part
- In Process
- Repaired
- Ready for Delivery
- Irreparable

You can customize them in the database if needed.

---

## Common Troubleshooting

### Supabase connection error

**Symptom**: "Failed to fetch" or network errors

**Solution**:
1. Verify environment variables are correct
2. Ensure Supabase project is active
3. Check that URL includes `https://` at the start

### Authentication error

**Symptom**: Cannot log in

**Solution**:
1. Verify user exists in Supabase → Authentication → Users
2. Ensure email is verified
3. Check RLS policies in `profiles` and `usuarios` tables

### Permission errors

**Symptom**: "Permission denied" or "RLS policy violation"

**Solution**:
1. Verify user has correct role in `profiles` table
2. Check RLS policies in specific table
3. Ensure `auth.uid()` matches logged-in user

### Site doesn't load after deployment

**Symptom**: Blank page or 404 error

**Solution**:
1. Check build logs in Netlify
2. Verify build command is correct (`npm run build`)
3. Ensure publish directory is `dist`
4. Verify all dependencies are installed

---

## Future Updates

To update the system when new versions are available:

1. **Repository Pull**: Get latest code changes
2. **Push to GitHub**: Upload changes to your repository
3. **Netlify Auto-Deploy**: Netlify will detect and deploy automatically
4. **DB Migrations**: If there are database changes, run SQL scripts in Supabase

---

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [PostgreSQL Guide](https://www.postgresql.org/docs/)
- [Supabase Discord Community](https://discord.supabase.com)

---

## Support

If you have problems during installation:

1. Review this guide carefully
2. Consult documentation in other sections
3. Contact the development team

Welcome to Tecnoservicios J.A.! 🎉
