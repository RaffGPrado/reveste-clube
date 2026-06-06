# Project Overview: ReVeSte (reveste-clube)

**ReVeSte** is a circular fashion platform designed to facilitate sustainable clothing swaps among users. It utilizes a credit-based system where members can donate items to earn credits and use those credits to acquire "new" pre-loved pieces. The application is built as a responsive web app with a mobile-first approach.

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) (using `@tailwindcss/vite` plugin)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linting:** [ESLint](https://eslint.org/) with `typescript-eslint`

## Architecture

The project follows a standard React SPA structure:

- **Entry Point:** `src/main.tsx` renders the `App` component.
- **Main Logic:** `src/App.tsx` manages the core application state, including authentication, onboarding status, and navigation between screens.
- **Components:** `src/components/` contains all the UI screens and reusable components:
    - `OnboardingScreen.tsx`: Initial introduction to the platform.
    - `LoginScreen.tsx`: User authentication.
    - `HomeScreen.tsx`: Dashboard with user stats (credits, donated items, messages) and recommended items.
    - `MarketplaceScreen.tsx`: Interface for exploring and searching for available clothing items.
    - `CreditsScreen.tsx`: Management of the user's credit balance.
    - `ChatScreen.tsx`: Messaging system for coordination between users.
    - `ProfileScreen.tsx`: User profile management.
    - `Navigation.tsx`: Responsive navigation component (Sidebar for desktop, Bottom Bar for mobile).
- **Styles:** `src/index.css` contains the global Tailwind CSS imports.
- **Assets:** `src/assets/` contains static images and icons.

## Building and Running

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Linting
```bash
npm run lint
```

### Preview Build
```bash
npm run preview
```

## Development Conventions

- **Component Patterns:** Use Functional Components with TypeScript (`React.FC`).
- **Styling:** Strictly use Tailwind CSS utility classes for styling. Avoid writing custom CSS unless absolutely necessary.
- **State Management:** Currently uses React's `useState` hook for local and top-level state management in `App.tsx`.
- **Navigation:** Navigation is state-driven within `App.tsx` rather than using a routing library like `react-router-dom` (current implementation).
- **Responsive Design:** Follow a mobile-first approach. Use Tailwind's responsive modifiers (e.g., `md:`, `lg:`) to adjust layouts for larger screens.
- **Icons:** Use `lucide-react` for all iconography.
- **Naming:** Use PascalCase for component names and files (`HomeScreen.tsx`), and camelCase for variables and functions.
