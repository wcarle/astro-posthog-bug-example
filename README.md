# PostHog Astro Demo

A demonstration application built with Astro and Solid.js to showcase PostHog JavaScript SDK integration and help identify potential bugs.

## Features

- **Astro 5.x Framework**: Modern static site generator with partial hydration
- **Client-Side Router**: ClientRouter enabled for smooth page transitions
- **Solid.js Integration**: Reactive components for interactive UI elements
- **PostHog Analytics**: Integrated with custom identity management and route pattern tracking
- **Multiple Pages**: Home, About, and Demo pages to test navigation
- **Interactive Components**: Counter, Navigation, and Todo List components

## PostHog Configuration

This demo uses the following PostHog settings:

- **Manual Pageview Tracking**: `capture_pageview: false`
- **localStorage Persistence**: `persistence: "localStorage"` (no cookies)
- **Identified-Only Profiles**: `person_profiles: "identified_only"`
- **Route Pattern Tracking**: Sends `Astro.routePattern` with each pageview on initial load
- **ClientRouter + View Transitions**: Full client-side routing with smooth transitions
- **Navigation Event Tracking**: Captures pageviews on client-side navigation via `astro:page-load` event

### Mock Identity Data

The application uses hardcoded mock data for demonstration:

```javascript
{
  projectApiKey: "API KEY HERE",
  distinctId: "user_12345",
  groups: {
    company: "example_company_123",
    game: "demo_game_456"
  }
}
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. Install dependencies:

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:4321`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
/
├── src/
│   ├── components/
│   │   ├── Counter.tsx              # Simple counter component
│   │   ├── Navigation.tsx           # Navigation with route tracking
│   │   └── InteractiveDemo.tsx      # Todo list component
│   ├── layouts/
│   │   └── MainLayout.astro         # Main layout with PostHog script
│   └── pages/
│       ├── index.astro              # Home page
│       ├── about.astro              # About page
│       └── demo.astro               # Demo page with all components
├── astro.config.mjs                 # Astro configuration
├── tsconfig.json                    # TypeScript configuration
└── package.json                     # Dependencies
```

## Testing PostHog Integration

### Browser Developer Tools

1. Open the application in your browser
2. Open Developer Tools (F12)
3. Navigate to the **Network** tab
4. Filter by "posthog" or "decide"
5. Navigate between pages and interact with components
6. Observe the PostHog API calls

### Checking localStorage

In the browser console, run:

```javascript
// View all PostHog data in localStorage
Object.keys(localStorage).filter(key => key.includes('posthog'))

// Get the PostHog instance
window.posthog

// Get current user ID
posthog.get_distinct_id()

// Get current groups
posthog.getGroups()
```

## Bug Reporting

When identifying a bug with PostHog:

1. Note the page/route where the issue occurs
2. Check the browser console for errors
3. Examine the Network tab for failed/unexpected API calls
4. Check localStorage for PostHog data
5. Note the route pattern from `Astro.routePattern`

## Components

### Counter (`Counter.tsx`)

A simple counter with increment, decrement, and reset buttons. Tests basic Solid.js reactivity.

### Navigation (`Navigation.tsx`)

Client-side navigation component that tracks the current page and provides links to all routes.

### Interactive Demo (`InteractiveDemo.tsx`)

A todo list application with CRUD operations to test complex state management and user interactions.

## Notes

- The PostHog snippet is loaded inline in the layout using the official PostHog initialization code
- Route patterns are captured with each pageview to help identify issues with specific routes
- Client-side routing is enabled via Astro View Transitions for smooth page transitions
- PostHog pageviews are captured on both initial load and client-side navigation
- All components use the `client:load` directive to ensure they hydrate on page load
- The demo uses mock data - replace with real PostHog credentials for actual analytics

## License

MIT

