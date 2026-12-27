# Little Lemon Restaurant — React Frontend (`front-end-proyect`)

React application for the **Little Lemon** Mediterranean restaurant (Meta Front-End Developer Capstone).

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server (http://localhost:3000)
npm start

# 3. Run unit & integration tests
npm test -- --watchAll=false --verbose

# 4. Create production build
npm run build
```

## Routes

- `/` — Homepage (`CallToAction`, `Specials`, `CustomersSay`, `Chicago`)
- `/booking` — Table reservation page (`BookingPage`, `BookingForm`, `BookingSlot`)
- `/confirmed` — Reservation confirmation screen (`ConfirmedBooking`)
- `/about` — About Little Lemon Chicago (`Chicago`)
- `/menu` & `/order-online` — Weekly specials (`Specials`)

## Key Implementation Details

- **State Management:** `availableTimes` is managed in `src/Main.js` with `useReducer(updateTimes, undefined, initializeTimes)` and passed down via props.
- **API Integration:** Uses the Coursera Capstone API (`fetchAPI` / `submitAPI`) loaded in `public/index.html`, wrapped in `src/api.js` with a deterministic fallback for local testing and MIME-strict browsers.
- **Validation:** Combines HTML5 constraints (`required`, `min`, `max`, `type`) with React validation (`validateBookingForm`) and accessible `role="alert"` error messages.
- **Accessibility:** Semantic HTML5 landmarks, skip-to-content link, `aria-label="On Click"` on CTA actions, `aria-current="page"`, `aria-live="polite"`, and explicit `<label htmlFor>` bindings.
