# Rightly Dividing Sections - Tutorial

## Welcome to the Tutorial

This tutorial will guide you through using Rightly Dividing Sections step-by-step. By the end, you'll be able to create, edit, and manage your sections confidently.

## Table of Contents

1. [Tutorial Overview](#tutorial-overview)
2. [Getting Started Tutorial](#getting-started-tutorial)
3. [Creating Your First Section](#creating-your-first-section)
4. [Viewing and Navigating Sections](#viewing-and-navigating-sections)
5. [Editing Sections Tutorial](#editing-sections-tutorial)
6. [Advanced Features](#advanced-features)
7. [Practice Exercises](#practice-exercises)

## Tutorial Overview

### What You'll Learn

- How to navigate the application
- How to create new sections
- How to edit existing sections
- How to format content for A4 pages
- How to manage multiple sections
- Best practices for content creation

### Prerequisites

- Basic computer skills
- Web browser installed
- Text editing experience helpful but not required

### Estimated Time

- **Quick Start**: 10 minutes
- **Full Tutorial**: 30 minutes
- **Practice Exercises**: 20 minutes

## Getting Started Tutorial

### Step 1: Launch the Application

1. Open your terminal/command prompt
2. Navigate to the project directory:
```bash
cd "/Users/henryoh/Documents/eloquent speech_rightlydividing/rightlydividing-sections"
```

3. Install dependencies (if not done):
```bash
npm install
```

4. Start the server:
```bash
npm run dev
```

5. Open your browser to: `http://localhost:3000`

**Expected Result**: You should see the homepage with a welcome message and "+ Add New Section" button.

### Step 2: Explore the Homepage

**What to Look For:**
- Title: "Rightly Dividing Sections"
- Description text
- "+ Add New Section" button (gradient colored)
- Grid area for sections (may be empty initially)

**Try This:**
- Hover over the "+ Add New Section" button
- Notice the shadow effect
- Check the overall design and colors

**Understanding the Layout:**
- **Header**: Title and description at top
- **Action Button**: Prominent call-to-action
- **Content Grid**: Where sections will appear

## Creating Your First Section

### Tutorial: Create a Test Section

**Goal**: Create your first section to understand the process.

**Step-by-Step:**

1. **Click "+ Add New Section"**
   - Button is at the top center
   - Click to navigate to creation page

2. **Enter a Title**
   - Type: "My First Section"
   - Notice the large input field
   - Title appears in large, bold text

3. **Enter Content**
   - Type or paste some content
   - Example:
   ```
   This is my first section in the Rightly Dividing Sections application.
   
   I'm learning how to create sections with A4 page formatting.
   
   This content will be displayed in a beautiful, print-friendly format.
   ```

4. **Check Character Count**
   - Look at the counter below the textarea
   - Shows: "Character count: X (Approx. Y pages)"
   - Keep content under 4000 characters for 2 pages

5. **Click "Create Section"**
   - Green gradient button
   - Saves your section
   - Redirects to the section view page

**Expected Result**: You should see your section displayed in A4 format with your title and content.

### Understanding the Creation Page

**Key Elements:**
- **Title Input**: Large, bold text input
- **Content Textarea**: Large text area for content
- **Character Counter**: Shows length and page estimate
- **Action Buttons**: Create (green) and Cancel (gray)

**Tips:**
- Title should be descriptive
- Content can be multiple paragraphs
- Line breaks are preserved
- Character counter helps manage length

## Viewing and Navigating Sections

### Tutorial: Navigate Between Sections

**Goal**: Learn how to view sections and navigate the application.

**Step-by-Step:**

1. **View Your Section**
   - After creating, you're on the section page
   - Notice the A4 page format
   - Content is displayed with proper formatting

2. **Navigate Back to Homepage**
   - Click "← Back to All Sections" link
   - Located at top-left
   - Returns you to homepage

3. **View Section from Homepage**
   - Click on any section card
   - Card shows title and preview
   - Click anywhere on the card to open

4. **Use Browser Navigation**
   - Use browser back button
   - Use browser forward button
   - Notice URL changes: `/section/[id]`

**Understanding the Section Page:**
- **Navigation Bar**: Top section with back link and action buttons
- **A4 Page Container**: White page with shadow
- **Content Display**: Formatted title and content
- **Action Buttons**: Edit and Delete (when not editing)

### Tutorial: Understanding the Grid Layout

**Goal**: Understand how sections are displayed on homepage.

**Features:**
- **Grid Layout**: Responsive grid (1-3 columns)
- **Section Cards**: Each section in its own card
- **Card Information**:
  - Section title (bold, 2 lines max)
  - Content preview (3 lines max)
  - Last updated date
  - "View →" indicator

**Try This:**
- Create 3-4 sections
- Notice how they arrange in grid
- Resize browser window to see responsive layout
- Hover over cards to see shadow effect

## Editing Sections Tutorial

### Tutorial: Edit an Existing Section

**Goal**: Learn how to modify section content.

**Step-by-Step:**

1. **Open a Section**
   - Navigate to any section page
   - View the current content

2. **Enter Edit Mode**
   - Click "Edit" button (top-right)
   - Page switches to edit mode
   - Title and content become editable

3. **Make Changes**
   - Modify the title if needed
   - Edit the content
   - Watch character counter update

4. **Save Changes**
   - Click "Save" button (green)
   - Changes are saved immediately
   - Page switches back to view mode

5. **Cancel Changes (Optional)**
   - Click "Cancel" button (gray)
   - Reverts to original content
   - No changes are saved

**Understanding Edit Mode:**
- **Title Input**: Editable text field
- **Content Textarea**: Large editable area
- **Character Counter**: Updates in real-time
- **Action Buttons**: Save (green) and Cancel (gray)

### Tutorial: Practice Editing

**Exercise:**
1. Create a section with placeholder text
2. Edit it to add proper content
3. Save and verify changes
4. Edit again to fix formatting
5. Save final version

**Tips:**
- Save frequently while editing
- Use Cancel if you make mistakes
- Check character count before saving
- Preview content in textarea

## Advanced Features

### Tutorial: Managing Multiple Sections

**Goal**: Learn to work with multiple sections effectively.

**Step-by-Step:**

1. **Create Multiple Sections**
   - Create 5-6 sections with different topics
   - Use descriptive titles
   - Vary content length

2. **Organize on Homepage**
   - Sections appear in creation order
   - Scroll to see all sections
   - Each card is clickable

3. **Navigate Between Sections**
   - Click section → view → back → click another
   - Use browser back/forward
   - Notice URL structure: `/section/1`, `/section/2`, etc.

4. **Edit Multiple Sections**
   - Edit one section, save
   - Navigate to another, edit, save
   - All changes persist

**Best Practices:**
- Use consistent naming for related sections
- Group related topics together
- Update sections regularly
- Delete outdated sections

### Tutorial: Content Formatting

**Goal**: Learn how to format content for best display.

**Formatting Guidelines:**

1. **Paragraphs**
   - Use blank lines between paragraphs
   - Each paragraph should be 3-5 sentences
   - Example:
   ```
   First paragraph with multiple sentences.
   
   Second paragraph separated by blank line.
   ```

2. **Line Breaks**
   - Single line break = new line
   - Double line break = new paragraph
   - Preserved in display

3. **Structure**
   - Start with introduction
   - Main content in middle
   - Conclusion at end
   - Use clear transitions

4. **Bible Verses**
   - Format: "Verse text" — Book Chapter:Verse
   - Include reference clearly
   - Example:
   ```
   "For the law was given by Moses, but grace and truth came by Jesus Christ." — John 1:17 (KJV)
   ```

### Tutorial: A4 Page Optimization

**Goal**: Ensure content fits properly in A4 format.

**Step-by-Step:**

1. **Check Character Count**
   - Aim for 2000-4000 characters
   - 2000 = approximately 1 page
   - 4000 = approximately 2 pages

2. **Preview in Browser**
   - View section page
   - Check if content fits
   - Scroll if needed (should fit in 2 pages)

3. **Adjust Content**
   - If too long: reduce content or split
   - If too short: add more detail
   - Aim for 1-2 pages

4. **Print Preview**
   - Press Ctrl/Cmd + P
   - Check page count
   - Verify formatting

**Tips:**
- Use print preview to verify actual length
- Character count is approximate
- Actual page count depends on formatting
- Split very long content into multiple sections

## Practice Exercises

### Exercise 1: Create Your First Real Section

**Task**: Create a section about "The Foundation of Rightly Dividing"

**Requirements:**
- Title: "The Foundation of Rightly Dividing"
- Content: 1-2 pages about the foundation
- Include at least 3 Bible verse references
- Use proper paragraph formatting

**Steps:**
1. Click "+ Add New Section"
2. Enter title
3. Write content (aim for 2000-3000 characters)
4. Include Bible verses with references
5. Format with paragraphs
6. Check character count
7. Create section
8. Review the result

### Exercise 2: Edit and Improve

**Task**: Edit the section you just created

**Requirements:**
- Add more content
- Improve formatting
- Add more Bible verses
- Ensure it's 1-2 pages

**Steps:**
1. Open your section
2. Click "Edit"
3. Enhance the content
4. Improve formatting
5. Add more verses
6. Check character count
7. Save changes
8. Review improvements

### Exercise 3: Create Multiple Related Sections

**Task**: Create 3 related sections

**Requirements:**
- Section 1: "Introduction to Rightly Dividing"
- Section 2: "Key Principles of Rightly Dividing"
- Section 3: "Application of Rightly Dividing"
- Each 1-2 pages
- Related but independent

**Steps:**
1. Create first section
2. Create second section
3. Create third section
4. View all on homepage
5. Navigate between them
6. Verify they're related but independent

### Exercise 4: Content Management

**Task**: Practice managing sections

**Requirements:**
- Edit one section
- Delete one section (create a test one first)
- Create a new section
- Navigate between all sections

**Steps:**
1. Create a test section
2. Edit an existing section
3. Delete the test section
4. Create a new section
5. View all sections on homepage
6. Navigate through all sections

## Next Steps

After completing this tutorial:

1. **Read the Manual**: For detailed information
2. **Check Quick Start**: For quick reference
3. **Start Creating**: Begin your own sections
4. **Explore Features**: Try all the features
5. **Practice Regularly**: Create sections regularly

## Troubleshooting Tutorial Issues

### Issue: Can't See Sections

**Solution:**
1. Check if server is running
2. Refresh the page
3. Check browser console for errors
4. Verify localStorage is enabled

### Issue: Content Not Saving

**Solution:**
1. Make sure you clicked "Save"
2. Check browser console
3. Try refreshing and editing again
4. Verify localStorage access

### Issue: Character Count Wrong

**Solution:**
1. Character count is approximate
2. Actual page count may vary
3. Use print preview for accurate count
4. Adjust content as needed

## Summary

You've learned:
- ✅ How to navigate the application
- ✅ How to create sections
- ✅ How to view sections
- ✅ How to edit sections
- ✅ How to format content
- ✅ How to manage multiple sections

**Congratulations!** You're now ready to use Rightly Dividing Sections effectively.

---

**Ready for More?** Check out the Manual for advanced features and best practices.

