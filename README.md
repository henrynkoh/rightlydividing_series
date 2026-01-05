# Rightly Dividing Sections

A Next.js application for creating and managing rightly dividing sections with A4-sized pages. Perfect for Bible teachers, pastors, and ministry leaders who want to organize their teachings professionally.

## Overview

Rightly Dividing Sections helps you create, manage, and organize your "rightly dividing" content in beautiful A4 format. Each section is designed to fit within 1-2 A4 pages, making it perfect for printing, sharing, or digital viewing.

The name comes from 2 Timothy 2:15 (KJV): "Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth."

## Features

- **Landing Page**: Displays all section titles in a responsive grid layout
- **Section Pages**: Individual pages for each section with A4 sizing (1-2 pages max)
- **Input Mode**: Create and edit sections through an intuitive interface
- **Design Consistency**: Matches the appendix design patterns, layouts, and colors
- **Print-Friendly**: Optimized for printing and PDF export
- **Free to Use**: No cost, no credit card, no limitations
- **Local Storage**: Your sections are saved in your browser

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Modern web browser

### Installation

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

### First Steps

1. Click **"+ Add New Section"** on the homepage
2. Enter a title for your section
3. Enter content (1-2 pages, approximately 2000-4000 characters)
4. Click **"Create Section"**
5. View your section in beautiful A4 format

## Project Structure

```
rightlydividing-sections/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                 # Landing page (homepage)
│   ├── globals.css              # Global styles with A4 sizing
│   ├── new/
│   │   └── page.tsx            # Create new section page
│   └── section/
│       └── [id]/
│           └── page.tsx        # Individual section page
├── lib/
│   └── sections.ts             # Section data management
├── marketing/                  # Marketing materials
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## A4 Page Sizing

Each section is designed to fit within:
- **Minimum**: 1 A4 page (297mm height, ~2000 characters)
- **Maximum**: 2 A4 pages (594mm height, ~4000 characters)

The A4 sizing is implemented via CSS with print-friendly styles. Content automatically adjusts to fit within these limits.

### Print Settings

For best printing results:
1. Open section page
2. Press `Ctrl/Cmd + P`
3. Select "Save as PDF" or your printer
4. Set paper size to A4
5. Set margins to "Minimum"
6. Enable "Background graphics"

## Usage Guide

### Creating Sections

1. Click **"+ Add New Section"** on homepage
2. Enter a clear, descriptive title
3. Enter content (1-2 pages)
4. Check character counter for page estimate
5. Click **"Create Section"**

### Viewing Sections

- **Homepage**: All sections displayed in grid
- **Section Page**: Click any section title to view full content
- **Navigation**: Use "← Back to All Sections" to return

### Editing Sections

1. Open the section you want to edit
2. Click **"Edit"** button
3. Make your changes
4. Click **"Save"** to update
5. Click **"Cancel"** to discard changes

### Deleting Sections

1. Open the section you want to delete
2. Click **"Delete"** button
3. Confirm deletion
4. You'll be redirected to homepage

## Documentation

- **README.md** (this file) - Overview and quick start
- **MANUAL.md** - Complete user manual with detailed instructions
- **TUTORIAL.md** - Step-by-step tutorial with exercises
- **QUICKSTART.md** - 5-minute quick start guide
- **SETUP.md** - Detailed setup instructions

## Marketing Materials

All marketing materials are located in the `marketing/` directory:

- **facebook-ad.md** - Facebook ad campaign guide
- **instagram-ad.md** - Instagram ad strategies
- **threads-ad.md** - Threads platform content
- **blogger-post.md** - Blogger post template
- **naver-blog-post.md** - Naver blog post (Korean)
- **tistory-post.md** - Tistory post (Korean)
- **wordpress-post.md** - WordPress post template
- **newsletter-template.md** - Newsletter templates
- **email-template.md** - Email campaign templates

## Technologies Used

- **Next.js 16.1.1** - React framework
- **React 19.2.3** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Styling
- **localStorage** - Data persistence

## Storage

Currently uses **localStorage** for data persistence. This means:
- Data is stored in your browser
- Data persists between sessions
- Data is specific to each browser/device

**For production**, consider:
- Database integration (PostgreSQL, MongoDB, etc.)
- API endpoints for CRUD operations
- User authentication
- Cloud storage

## Best Practices

### Content Organization
- Use clear, descriptive titles
- Keep content focused (1-2 pages per section)
- Include Bible verse references
- Format with paragraphs for readability

### Workflow
- Plan content before writing
- Review before saving
- Organize related sections together
- Update sections regularly

### Naming Conventions
- Use consistent naming for related sections
- Include key concepts in titles
- Consider using "Part 1", "Part 2" for series

## Troubleshooting

### Sections Not Loading
- Clear browser cache and reload
- Verify localStorage is enabled
- Check browser console for errors

### Content Not Saving
- Make sure you clicked "Save" button
- Check browser console for errors
- Verify localStorage access

### A4 Sizing Issues
- Check browser zoom level (should be 100%)
- Verify CSS is loaded properly
- Clear cache and hard refresh (Ctrl/Cmd + Shift + R)

## Contributing

This is a personal project, but suggestions and feedback are welcome!

## License

Private project - All rights reserved

## Support

For help and support:
1. Check the documentation (MANUAL.md, TUTORIAL.md)
2. Review README.md
3. Check browser console for errors

---

**Version**: 1.0.0  
**Last Updated**: 2025-01-04

**Ready to Start?** Run `npm install` and `npm run dev` to get started!

