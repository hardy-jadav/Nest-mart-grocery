Create a fully responsive eCommerce homepage using **HTML5, Tailwind CSS, and Vanilla JavaScript** based on the provided SVG design. The implementation must match the design **pixel-perfect (same-to-same UI)** including spacing, typography, alignment, colors, shadows, borders, hover states, and responsive behavior.

## Tech Stack

* HTML5
* Tailwind CSS
* Vanilla JavaScript only
* No React or frameworks

## Important Development Rules

* Use **semantic HTML5 structure**
* Use **CSS variables for all colors, spacing, fonts, and theme values**
* Keep the code modular and maintainable
* Follow clean production-level folder structure
* Ensure responsive behavior across:

  * Mobile
  * Tablet
  * Desktop
* Use reusable utility classes/components where possible
* Optimize for accessibility and performance

---

# Required Homepage Sections

Implement all of these sections exactly as shown in the SVG design:

1. Header / Top Bar
2. Navigation Menu
3. Hero Banner
4. Sidebar Filters
5. Popular Products
6. Deals of the Day
7. Promotional Banners
8. Shop by Categories
9. Product Lists

   * Top Selling
   * Trending
   * Recently Added
   * Top Rated
10. Newsletter CTA
11. Footer

---

# Functional Requirements

## Header

* Sticky header on scroll
* Responsive navigation
* Mobile hamburger menu
* Accessible search form
* Keyboard accessible icons/buttons

## Product Sections

* Product cards with:

  * Image
  * Title
  * Price
  * Rating
  * CTA buttons
* Hover interactions
* Responsive grid layout

## Sidebar Filters

* Collapsible on mobile
* Accessible checkbox/radio controls
* Sticky behavior on desktop if needed

## Deals of the Day

* Countdown timer using JavaScript
* Dynamic deal cards

## Newsletter CTA

* Email validation
* Accessible form labels

---

# Accessibility Requirements (Very Important)

The entire implementation must follow:

## WCAG 2.1 AA Compliance

Include:

* Proper color contrast
* Focus states
* ARIA labels where needed
* Accessible forms
* Screen reader support

## Keyboard Accessibility

* All buttons and controls reachable via keyboard
* Visible focus indicators
* Proper tab order

## Semantic HTML

Use:

* header
* nav
* main
* section
* article
* aside
* footer
* button
* form
* label

Avoid unnecessary div wrappers.

---

# Styling Requirements

## Tailwind CSS

* Use Tailwind utility classes
* Create reusable component classes where appropriate
* Maintain consistent spacing system

## Theme Variables

Define theme variables using CSS custom properties:

```css
:root {
  --color-primary: ;
  --color-secondary: ;
  --color-accent: ;
  --color-bg: ;
  --color-text: ;
  --color-border: ;
  --radius-sm: ;
  --radius-md: ;
  --radius-lg: ;
}
```

All colors in the project must use variables.

---

# JavaScript Requirements

Use Vanilla JavaScript for:

* Mobile menu toggle
* Sticky header logic
* Deals countdown timer
* Product interactions
* Search behavior
* Sidebar toggle
* Newsletter validation

Keep JS modular and clean.

---

# Responsive Requirements

## Mobile First Approach

Breakpoints:

* Mobile
* Tablet
* Laptop
* Large Desktop

Ensure:

* No overflow issues
* Proper spacing
* Touch-friendly UI
* Optimized typography scaling

---

# Code Quality Expectations

* Production-ready code
* Well-structured files
* Comment important logic
* Clean indentation
* Reusable components
* Avoid duplicate code

---

# Final Goal

Recreate the provided SVG homepage design as accurately as possible using HTML5 + Tailwind CSS + JavaScript while maintaining:

* Pixel-perfect UI
* Full responsiveness
* Accessibility standards
* Clean architecture
* Theme customization support via CSS variables.
Show less
Prompt is too long

