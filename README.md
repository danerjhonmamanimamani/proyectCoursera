# Little Lemon Restaurant — Meta Front-End Developer Capstone

A responsive React web application for the **Little Lemon** Mediterranean restaurant in Chicago, featuring an interactive table reservation system built according to the UX/UI design system and Figma high-fidelity mockups.

## Features

- **UX/UI Design System (Figma):** Wireframe, interactive *Select Occasion* dropdown component with Smart Animate prototype, Brand Style Guide (`Markazi Text` & `Karla`, `#495E57`, `#F4CE14`, `#EE9972`, `#FBDABB`, `#EDEFEE`, `#333333`), and High-Fidelity Homepage mockup.
- **Responsive 12-Column Layout:** Built with CSS Grid and Flexbox with breakpoints for desktop, tablet (`<= 1024px`), and mobile (`<= 768px`).
- **Semantic HTML5 & Accessibility:** Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<blockquote>`, `<address>`, `<footer>`, `<fieldset>`, `<legend>`, skip-to-main link, ARIA attributes (`aria-label`, `aria-current`, `aria-live`, `aria-required`, `aria-invalid`, `aria-describedby`), and explicit `<label htmlFor>` associations.
- **Interactive Table Reservation Flow (`/booking` → `/confirmed`):**
  - Lifted `availableTimes` state managed with `useReducer` (`initializeTimes`, `updateTimes`) in `Main.js`.
  - Connected to the booking API (`fetchAPI` & `submitAPI`) with dynamic time-slot updates per selected date and live `BookingSlot` availability list.
  - Client-side **HTML5** (`required`, `min`, `max`, `type`) and **React** validation with inline error alerts, edge-case handling (empty slots, past dates, failed submissions), and automatic navigation to `ConfirmedBooking`.
- **Automated Unit & Integration Tests:** 17 React Testing Library / Jest tests covering component rendering, HTML5 validation attributes, JavaScript validation logic, reducer/API integration, booking submission, and edge cases.

## Figma Design Files

- **Homepage Wireframe & High-Fidelity Design + Brand Style Guide:** https://www.figma.com/design/SUNtxrkX15gafPf4B3a9UK
- **Interactive Occasion Dropdown Prototype:** https://www.figma.com/design/SUNtxrkX15gafPf4B3a9UK?node-id=6-153

## Project Structure

```text
.
├── front-end-proyect/        # React web application (Create React App)
│   ├── public/
│   │   ├── index.html        # SEO/Open Graph meta tags, Google Fonts, API script
│   │   └── og-image.jpg      # Open Graph social sharing preview image
│   └── src/
│       ├── App.js            # Root semantic layout (Fragment + Skip link)
│       ├── Header.js         # Top brand logo header
│       ├── Nav.js            # React Router navigation bar with active state
│       ├── Main.js           # Routes, useReducer booking state, submitForm
│       ├── HomePage.js       # Homepage composition
│       ├── CallToAction.js   # Hero section with Reserve a Table CTA
│       ├── Specials.js       # Weekly specials dish cards
│       ├── CustomersSay.js   # Customer testimonials
│       ├── Chicago.js        # About Little Lemon & Mario/Adrian story
│       ├── BookingPage.js    # Reservation page & available slots sidebar
│       ├── BookingForm.js    # Controlled reservation form + validation
│       ├── BookingSlot.js    # Reusable available time slot item
│       ├── ConfirmedBooking.js # Reservation confirmation view
│       ├── Footer.js         # Doormat navigation, contact address, social links
│       ├── api.js            # Booking API wrapper (fetchAPI / submitAPI)
│       ├── BookingForm.test.js # Unit & integration tests
│       └── App.test.js       # Root app test
└── images&icons/             # Original course brand assets
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** (v9 or later)

### Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/danerjhonmamanimamani/proyectCoursera.git
   cd proyectCoursera/front-end-proyect
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the local development server:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
Visit [http://localhost:3000/booking](http://localhost:3000/booking) (or click **Reservations** / **Reserve a Table**) to test the table reservation flow.

### Running Tests

Run the Jest + React Testing Library test suite:

```bash
npm test -- --watchAll=false --verbose
```

### Building for Production

Create an optimized production bundle:

```bash
npm run build
```
