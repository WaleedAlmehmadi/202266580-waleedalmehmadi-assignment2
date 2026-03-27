# Technical Documentation

## Overview
Assignment 2 builds on the Assignment 1 portfolio by adding interactive features and better user feedback. The project remains a static front-end website with no backend, so it can run directly in a browser.

## Architecture
- `index.html` defines the structure and content sections.
- `css/styles.css` controls layout, color themes, transitions, responsive design, and animations.
- `js/script.js` handles all dynamic behavior and validation.
- `docs/` stores the required assignment documentation.

## Interactive Features
### 1. Personalized Greeting
- The user can enter a name in the hero panel.
- JavaScript saves the name in `localStorage`.
- The greeting badge updates immediately using the current time of day.
- A clear button removes the saved name and restores the default greeting.

### 2. Dynamic Project Filtering
- Users can search project cards while typing.
- Users can filter the same cards by category using buttons.
- Users can sort projects alphabetically in ascending or descending order.
- JavaScript combines the active search query, selected category, and selected sort order.
- If there are no results, an empty-state message is shown.

### 3. Contact Form Validation
- The form checks for:
  - valid name length
  - valid email format
  - message length of at least 10 characters
- If validation fails, the related field is highlighted and a friendly error message appears.
- If validation succeeds, a confirmation message is shown and the form resets.
- The form is a front-end demo only and does not send data to a backend service.

## Data Handling
This project uses `localStorage` for basic client-side data handling.

Stored values:
- `portfolio-theme`
- `portfolio-visitor-name`

These values allow the website to remember theme preference and the saved visitor name between page reloads.

## Animation and Transitions
- Hover transitions are applied to buttons and navigation elements.
- Project and content sections use a reveal-on-scroll animation through `IntersectionObserver`.
- Status messages animate into view for better visual feedback.
- Smooth scrolling is enabled for internal navigation links.

## Error Handling and Feedback
- Invalid form inputs display a clear message explaining what needs to be fixed.
- Search with no matching projects shows a helpful empty-state message.
- Saved-name validation prevents empty or too-short values.

## Responsive Design
- A mobile menu is shown on smaller screens.
- Layout grids collapse into one column for tablets and phones.
- Buttons and filter controls stack vertically on small devices for easier use.

## Browser Compatibility
Test target:
- Google Chrome
- Microsoft Edge
- Mozilla Firefox

## Running the Project
Open `index.html` directly in a browser or serve the folder using a local static server such as VS Code Live Server.
