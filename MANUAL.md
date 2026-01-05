# Rightly Dividing Sections - User Manual

## Table of Contents

1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Creating Sections](#creating-sections)
4. [Viewing Sections](#viewing-sections)
5. [Editing Sections](#editing-sections)
6. [Deleting Sections](#deleting-sections)
7. [A4 Page Formatting](#a4-page-formatting)
8. [Best Practices](#best-practices)
9. [Troubleshooting](#troubleshooting)
10. [FAQ](#faq)

## Introduction

Rightly Dividing Sections is a Next.js web application designed to help you create, manage, and organize "rightly dividing" sections. Each section is formatted as an A4-sized page (1-2 pages maximum), making it perfect for printing, sharing, or digital viewing.

### Key Features

- **A4 Page Format**: Each section is designed to fit within 1-2 A4 pages
- **Easy Input Mode**: Simple interface for creating and editing content
- **Beautiful Design**: Matches the appendix design with gradients and modern styling
- **Local Storage**: Your sections are saved in your browser
- **Print-Friendly**: Optimized for printing and PDF export

## Getting Started

### Installation

1. Navigate to the project directory:
```bash
cd "/Users/henryoh/Documents/eloquent speech_rightlydividing/rightlydividing-sections"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to [http://localhost:3000](http://localhost:3000)

### First Time Setup

When you first open the application, you'll see:
- A welcome message
- A "+ Add New Section" button
- An empty grid (or a default section if configured)

## Creating Sections

### Step-by-Step Guide

1. **Click "Add New Section"**
   - Located at the top of the homepage
   - Opens the section creation page

2. **Enter Section Title**
   - Type a clear, descriptive title
   - This will appear on the homepage grid
   - Example: "The Foundation of Rightly Dividing"

3. **Enter Content**
   - Type or paste your section content
   - Content should be 1-2 pages (approximately 2000-4000 characters)
   - Character counter shows your progress
   - Warning appears if content exceeds 2 pages

4. **Review and Create**
   - Check character count and page estimate
   - Click "Create Section" to save
   - Or click "Cancel" to discard

### Content Guidelines

**Minimum Requirements:**
- At least 1 page of content (approximately 2000 characters)
- Clear, structured content
- Proper formatting with line breaks

**Maximum Limits:**
- Maximum 2 pages (approximately 4000 characters)
- System will warn if you exceed this limit
- Consider splitting very long content into multiple sections

**Best Practices:**
- Use clear headings and subheadings
- Break content into paragraphs
- Use bullet points for lists
- Include relevant Bible verses with references

## Viewing Sections

### Homepage View

The homepage displays all your sections in a grid layout:
- **Section Cards**: Each card shows:
  - Section title
  - Preview of content (first 150 characters)
  - Last updated date
  - "View →" button

### Individual Section View

Click any section title to view the full content:
- **A4 Page Display**: Content displayed in A4 format
- **Navigation**: "← Back to All Sections" link
- **Actions**: Edit and Delete buttons
- **Print-Friendly**: Optimized for printing

### Navigation

- **Homepage**: Click the logo or "Back to All Sections"
- **Between Sections**: Use browser back button or homepage link
- **Keyboard Shortcuts**: 
  - `Esc` to cancel editing
  - `Ctrl/Cmd + S` to save (when editing)

## Editing Sections

### How to Edit

1. **Navigate to Section**
   - Click on the section title from homepage
   - Or use direct URL: `/section/[id]`

2. **Click "Edit" Button**
   - Located in the top-right corner
   - Switches to edit mode

3. **Make Changes**
   - Edit title in the input field
   - Edit content in the textarea
   - Character counter updates in real-time

4. **Save Changes**
   - Click "Save" button
   - Changes are saved to localStorage
   - Page automatically updates

5. **Cancel Editing**
   - Click "Cancel" button
   - Reverts to original content
   - No changes are saved

### Editing Tips

- **Save Frequently**: Changes are only saved when you click "Save"
- **Check Character Count**: Ensure content stays within 1-2 page limit
- **Preview Before Saving**: Review your changes in the textarea
- **Use Formatting**: Line breaks are preserved in display

## Deleting Sections

### How to Delete

1. **Navigate to Section**
   - Open the section you want to delete

2. **Click "Delete" Button**
   - Located next to the Edit button
   - Red button for visual warning

3. **Confirm Deletion**
   - Browser confirmation dialog appears
   - Click "OK" to confirm
   - Click "Cancel" to abort

4. **Redirect**
   - After deletion, you're redirected to homepage
   - Section is permanently removed

### Important Notes

- **Permanent Action**: Deletion cannot be undone
- **No Recovery**: Deleted sections cannot be restored
- **Backup First**: Consider copying content before deleting

## A4 Page Formatting

### Page Specifications

- **Width**: 210mm (A4 standard width)
- **Height**: 
  - Minimum: 297mm (1 page)
  - Maximum: 594mm (2 pages)
- **Padding**: 20mm on all sides
- **Content Area**: 170mm × 257mm (1 page) or 170mm × 554mm (2 pages)

### Print Settings

**For Best Results:**
1. Open section page
2. Press `Ctrl/Cmd + P` (or File → Print)
3. Select "Save as PDF" or your printer
4. Set paper size to A4
5. Set margins to "Minimum" or "None"
6. Enable "Background graphics" for colors

### Screen Viewing

- **Desktop**: Full A4 page display
- **Tablet**: Scaled to fit screen
- **Mobile**: Responsive design
- **Zoom**: Use browser zoom for larger text

## Best Practices

### Content Organization

1. **Clear Titles**
   - Use descriptive, specific titles
   - Include key concepts or Bible references
   - Keep titles concise but informative

2. **Structured Content**
   - Use paragraphs for readability
   - Include headings if needed (in content)
   - Break up long blocks of text

3. **Bible Verses**
   - Include verse references
   - Format consistently
   - Use KJV when specified

4. **Length Management**
   - Aim for 1-2 pages per section
   - Split very long topics into multiple sections
   - Use "Part 1", "Part 2" in titles if needed

### Workflow Tips

1. **Plan Before Writing**
   - Outline your content first
   - Estimate length before writing
   - Consider splitting large topics

2. **Review Before Publishing**
   - Read through content before saving
   - Check for typos and formatting
   - Verify Bible verse references

3. **Organize Sections**
   - Use consistent naming conventions
   - Group related sections together
   - Update sections regularly

4. **Backup Your Work**
   - Export sections periodically
   - Copy important content
   - Consider database backup for production

## Troubleshooting

### Common Issues

**Sections Not Loading**
- **Solution**: Clear browser cache and reload
- **Check**: Verify localStorage is enabled
- **Try**: Open browser console for error messages

**Content Not Saving**
- **Solution**: Check if you clicked "Save" button
- **Check**: Verify browser has localStorage access
- **Try**: Refresh page and try again

**A4 Sizing Not Working**
- **Solution**: Check browser zoom level (should be 100%)
- **Check**: Verify CSS is loaded properly
- **Try**: Clear cache and hard refresh (Ctrl/Cmd + Shift + R)

**Character Counter Wrong**
- **Solution**: Character count is approximate
- **Note**: Actual page count may vary with formatting
- **Tip**: Use print preview to verify actual length

**Content Too Long Warning**
- **Solution**: Reduce content to fit 2 pages
- **Alternative**: Split into multiple sections
- **Check**: Remove unnecessary whitespace

### Browser Compatibility

**Supported Browsers:**
- Chrome (recommended)
- Firefox
- Safari
- Edge

**Required Features:**
- localStorage support
- CSS Grid support
- ES6+ JavaScript

## FAQ

### General Questions

**Q: How many sections can I create?**
A: There's no hard limit, but browser localStorage has a ~5-10MB limit. For many sections, consider using a database.

**Q: Can I export sections?**
A: Currently, sections are stored in localStorage. You can use browser DevTools to export, or print to PDF.

**Q: Can I share sections with others?**
A: Sections are stored locally in your browser. To share, you'd need to export the data or use a database/API.

**Q: Will my sections be lost if I clear browser data?**
A: Yes, if you clear localStorage. Consider backing up important sections regularly.

**Q: Can I organize sections into categories?**
A: Currently, all sections are displayed in a single grid. Categories could be added in future updates.

### Technical Questions

**Q: How do I change the default styling?**
A: Edit `app/globals.css` for global styles, or modify component files for specific styling.

**Q: Can I add images to sections?**
A: Currently, sections support text only. Images could be added with HTML formatting in future updates.

**Q: How do I change the page size limits?**
A: Edit the `.a4-page` class in `app/globals.css` to adjust min/max heights.

**Q: Can I use this offline?**
A: Yes, once loaded, the app works offline since it uses localStorage. However, you need internet for initial load.

**Q: How do I migrate to a database?**
A: Replace the functions in `lib/sections.ts` with API calls to your backend/database.

### Content Questions

**Q: What format should I use for Bible verses?**
A: Use standard format: "Verse text" — Book Chapter:Verse (KJV)

**Q: Can I use markdown formatting?**
A: Currently, plain text is supported. Line breaks are preserved. Markdown support could be added.

**Q: How do I estimate page count?**
A: Approximately 2000 characters = 1 page, 4000 characters = 2 pages. Actual count varies with formatting.

**Q: Can I copy content from Word/Google Docs?**
A: Yes, you can paste content. Formatting may need adjustment after pasting.

## Additional Resources

### Keyboard Shortcuts
- `Ctrl/Cmd + S`: Save (when editing)
- `Esc`: Cancel editing
- `Ctrl/Cmd + P`: Print section

### Browser DevTools
- **View localStorage**: Application → Local Storage
- **Export data**: Copy localStorage data
- **Import data**: Paste into localStorage (advanced)

### Support

For issues or questions:
1. Check this manual first
2. Review the README.md
3. Check browser console for errors
4. Verify all dependencies are installed

---

**Version**: 1.0.0  
**Last Updated**: 2025-01-04

