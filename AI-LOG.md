# AI Log

## Project

SaaS Pricing Comparison (Day 9)

## AI Tools Used

- OpenCode

## Planning

The project was planned before asking AI to generate or modify code.

- **My original project plan:** [Add your planning notes here]
- **My prediction before using AI:** [Add what you expected AI to help with]

## AI Tasks

- [x] Initial project file structure
- [x] Semantic HTML structure
- [x] CSS foundation
- [x] Monthly/Yearly toggle
- [x] Feature comparison improvements
- [x] FAQ improvements
- [x] Final accessibility audit

## AI Suggestions

| Suggestion | Accepted/Rejected | Reason |
|------------|-------------------|--------|
| [Add this after manual testing] | [Accepted/Rejected] | [Add reason] |
| [Add this after manual testing] | [Accepted/Rejected] | [Add reason] |
| [Add this after manual testing] | [Accepted/Rejected] | [Add reason] |

## Problems Found

### Bugs
- [Add this after manual testing]

### Accessibility Issues
- [Add this after manual testing]

### Responsive Issues
- Pricing grid `minmax(280px, 1fr)` could overflow at 320px viewport
- Navigation links could overlap on very small screens
- Toggle button text "Yearly (Save 20%)" could overflow on mobile

### Unfamiliar Code
- [Add this after manual testing]

## Manual Corrections

### What I Personally Changed
- Changed pricing grid default to 1 column, added media query for 600px+
- Added 400px breakpoint for stacked header and full-width toggle
- Removed redundant `overflow-x: auto` on comparison container
- Added reduced font sizes for mobile breakpoints

### Why I Changed It
- To prevent horizontal overflow at 320px viewport
- To ensure toggle buttons remain usable on small screens
- To simplify the table scroll behavior

### What I Learned
- [Add this after manual testing]

## AI Suggestion I Rejected

**Suggestion:** [Add this after manual testing]

**Why I rejected it:** [Add this after manual testing]

## Lessons Learned

### CSS Grid
- [Add this after manual testing]

### minmax()
- [Add this after manual testing]

### auto-fit
- [Add this after manual testing]

### Responsive Design
- Mobile-first default (1fr) with breakpoint for multi-column works better than relying only on auto-fit
- Very small screens (320px-400px) need special handling for navigation and toggle

### AI-Generated Code Review
- [Add this after manual testing]

## Final Reflection

[Add a short paragraph explaining how your final product decisions differed from AI suggestions.]
