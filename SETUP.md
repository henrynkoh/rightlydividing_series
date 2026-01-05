# Rightly Dividing Sections - Setup Guide

## Project Overview

This is a Next.js application designed to create and manage "rightly dividing" sections with A4-sized pages. Each section is designed to be:
- **Minimum**: 1 A4 page (297mm height)
- **Maximum**: 2 A4 pages (594mm height)
- **Input Mode**: Create and edit sections through an intuitive interface

## Features

✅ **Landing Page** - Displays all section titles in a grid layout  
✅ **Section Pages** - Individual pages with A4 sizing  
✅ **Create/Edit Mode** - Input interface for adding and editing sections  
✅ **Design Consistency** - Matches appendix design patterns, layouts, and colors  
✅ **LocalStorage** - Data persistence in browser  

## Installation

1. Navigate to the project directory:
```bash
cd "/Users/henryoh/Documents/eloquent speech_rightlydividing/rightlydividing-sections"
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
rightlydividing-sections/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page (homepage)
│   ├── globals.css         # Global styles with A4 sizing
│   ├── new/
│   │   └── page.tsx        # Create new section page
│   └── section/
│       └── [id]/
│           └── page.tsx   # Individual section page
├── lib/
│   └── sections.ts         # Section data management
└── package.json
```

## Usage

### Creating a New Section

1. Click **"+ Add New Section"** on the homepage
2. Enter a **title** for your section
3. Enter **content** (1-2 pages max)
   - Character counter shows approximate page count
   - Warning appears if content exceeds 2 pages
4. Click **"Create Section"**
5. You'll be redirected to view your new section

### Viewing Sections

1. On the homepage, all section titles are displayed in a grid
2. Click any section title to view its content
3. Each section is displayed in A4 format

### Editing a Section

1. Navigate to a section page
2. Click **"Edit"** button
3. Modify the title and/or content
4. Click **"Save"** to update
5. Click **"Cancel"** to discard changes

### Deleting a Section

1. Navigate to a section page
2. Click **"Delete"** button
3. Confirm deletion
4. You'll be redirected to the homepage

## A4 Page Specifications

- **Width**: 210mm (A4 standard)
- **Height**: 
  - Minimum: 297mm (1 page)
  - Maximum: 594mm (2 pages)
- **Padding**: 20mm on all sides
- **Print-friendly**: Optimized for printing

## Design Patterns

The application uses the same design patterns as the appendix:
- **Colors**: Indigo to pink gradients
- **Layout**: Rounded corners, shadows, gradient backgrounds
- **Typography**: Bold headings with gradient text
- **Spacing**: Consistent padding and margins

## Data Storage

Currently uses **localStorage** for data persistence. This means:
- Data is stored in the browser
- Data persists between sessions
- Data is specific to each browser/device

**For production**, consider:
- Database integration (PostgreSQL, MongoDB, etc.)
- API endpoints for CRUD operations
- User authentication
- Cloud storage

## Customization

### Adding Default Sections

Edit `lib/sections.ts` to add default sections in the `getSectionsFromStorage()` function.

### Styling

- Global styles: `app/globals.css`
- A4 page styles: `.a4-page` class
- Component styles: Inline Tailwind classes

### Page Limits

Adjust the character/page limits in:
- `app/new/page.tsx` - Character counter
- `app/globals.css` - A4 page max-height

## Next Steps

1. **Install dependencies**: `npm install`
2. **Start development**: `npm run dev`
3. **Create your first section**: Click "+ Add New Section"
4. **Customize as needed**: Modify styles, add features, etc.

## Troubleshooting

### Sections not loading
- Check browser console for errors
- Verify localStorage is enabled
- Clear browser cache and reload

### A4 sizing not working
- Check CSS is loaded properly
- Verify Tailwind is configured
- Check browser zoom level (should be 100%)

### Content too long
- The system warns if content exceeds 2 pages
- Edit the section to reduce content
- Character limit is approximately 4000 characters for 2 pages

