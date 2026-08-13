# SaaS Pricing Comparison

A responsive SaaS pricing comparison page built to practice CSS Grid, responsive layouts, pricing information architecture, and AI-assisted UI review.

## Project Overview

This project is a front-end pricing page for a fictional SaaS product called "SaaSCo." It demonstrates how to present multiple pricing tiers in a clear, accessible way using modern CSS techniques.

The focus is on clean information architecture, responsive design, and ethical pricing practices — no deceptive patterns or fake urgency.

## Problem

Users visiting a SaaS pricing page need to quickly understand the differences between plans and choose the one that fits their needs. Complex pricing pages with too many options, unclear limits, or deceptive tactics create confusion and distrust.

This project solves that by presenting pricing information in a straightforward, scannable format.

## Target User

- **Individual users** — Looking for a simple plan to get started
- **Growing teams** — Need more projects, storage, and collaboration features
- **Enterprise teams** — Require custom solutions, dedicated support, and scalable limits

## Features

- Three pricing tiers (Starter, Pro, Enterprise)
- Pro plan visually marked as "Recommended"
- Monthly/Yearly demonstration toggle
- Clear usage-limit explanations (projects, storage, team members)
- Feature comparison table with all plans
- FAQ section with expandable questions using `<details>`/`<summary>`
- Contact Sales call-to-action
- Responsive pricing cards using CSS Grid
- Mobile-friendly comparison table with horizontal scroll

## Technologies

- HTML5
- CSS3
- CSS Grid
- JavaScript

No frameworks or libraries are used.

## CSS Grid Concepts

| Concept | Description |
|---------|-------------|
| `display: grid` | Enables CSS Grid layout on the pricing cards container |
| `grid-template-columns` | Defines the column structure for the grid |
| `fr` | Fractional unit — distributes available space equally |
| `repeat()` | Repeats a column pattern without retyping |
| `minmax()` | Sets minimum and maximum size for each column |
| `auto-fit` | Automatically fits as many columns as possible, then collapses empty tracks |

The pricing cards use this pattern:

```css
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
```

## Responsive Behavior

- **Large screens (600px+):** Pricing cards use `auto-fit` with `minmax(280px, 1fr)` for 2-3 columns
- **Small screens (<600px):** Cards stack into a single column
- **Very small screens (<400px):** Header stacks vertically, toggle buttons go full-width
- **Comparison table:** Horizontal scroll wrapper on all screen sizes

## Pricing Decisions

| Plan | Price (Monthly) | Price (Yearly) | Target User |
|------|-----------------|----------------|-------------|
| Starter | $9/month | $90/year | Individuals and small teams |
| Pro | $19/month | $190/year | Growing teams needing more features |
| Enterprise | Custom | Custom | Large organizations with custom needs |

**Why Pro is recommended:** Pro offers the best balance of features and price for most growing teams. It is visually highlighted with a blue border and "Recommended" badge.

## Ethical Pricing

This project follows ethical pricing practices:

- No fake urgency (e.g., "Only 2 left!" or countdown timers)
- No deceptive crossed-out prices showing inflated "original" costs
- Usage limits are clearly explained in plain language
- The Monthly/Yearly toggle is a demonstration only — no real billing logic exists

## Accessibility

- Single `<h1>` with logical heading hierarchy (`h1` > `h2` > `h3`)
- `aria-label` on navigation and toggle group
- `aria-pressed` on toggle buttons for screen reader state
- `scope="col"` and `scope="row"` on table headers
- `<caption>` on the comparison table
- `<details>`/`<summary>` for keyboard-accessible FAQ
- No information communicated only through color

## Testing

- [ ] Desktop layout tested
- [ ] Mobile layout tested
- [ ] 320px viewport tested
- [ ] Pricing toggle tested
- [ ] Keyboard interaction tested
- [ ] Comparison table tested on mobile
- [ ] All pricing differences are understandable

## Screenshots

<!-- Add screenshots here after testing -->

**Desktop:**
![Desktop screenshot](screenshots/desktop.png)

**Mobile:**
![Mobile screenshot](screenshots/mobile.png)

## Limitations

- The Monthly/Yearly toggle is a demonstration only — it does not process real payments or subscriptions
- Enterprise pricing shows "Custom" with no checkout flow
- No backend or database integration exists
- FAQ items are not animated (open/close is instant)

## AI Collaboration

OpenCode was used as a UI and code collaborator throughout this project. AI assistance covered:

- Initial project structure setup
- Semantic HTML scaffolding
- CSS Grid implementation and responsive fixes
- JavaScript toggle functionality
- Accessibility audit and improvements

All AI suggestions were reviewed and adjusted manually. Final product decisions, implementation review, and corrections were made by the developer.

## Live Demo

Live Demo: [Add deployed URL here]

## Future Improvements

- Integrate real billing logic with Stripe or similar payment processor
- Add annual savings calculator showing exact discount amounts
- Improve accessibility testing with screen readers (NVDA, VoiceOver)
- Add smooth animation for FAQ open/close
- Create a backend for plan selection and user accounts
