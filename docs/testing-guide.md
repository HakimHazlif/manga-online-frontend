# Testing Guide

This document outlines the testing strategy and tools used to ensure the stability and correctness of the Manga Online Frontend. The project utilizes a multi-layered testing approach, primarily focusing on Unit and End-to-End (E2E) tests.

## 🧪 Unit & Component Testing (Jest & React Testing Library)

Unit tests focus on isolated pieces of logic, utility functions, and individual UI components.

### Tools
- **Jest**: The primary test runner and assertion library.
- **React Testing Library (RTL)**: Used for testing components from the user's perspective.
- **jsdom**: Simulates a browser environment in Node.js.

### Configuration
- **Environment**: Configured in `jest.config.ts`.
- **Mocks**: CSS and image imports are mocked using `identity-obj-proxy` and custom mocks in `src/__mocks__/`.
- **Global Setup**: `test/jest.setup.js` handles global mocks (like `fetch` and `window.matchMedia`).

### Testing Components with Providers
Since most components depend on Redux, TanStack Query, and Context, the project provides a custom render utility to avoid boilerplate in every test.

**Utility**: `renderWithProviders` (`src/__test__/utils/renderWithProviders.tsx`)

**Usage Example**:
```typescript
import { renderWithProviders } from '@/__test__/utils/renderWithProviders';

test('renders user profile', () => {
  renderWithProviders(<UserProfile />, {
    initialState: { user: { username: 'TestUser' } }
  });
  expect(screen.getByText('TestUser')).toBeInTheDocument();
});
```

---

## 🌐 End-to-End Testing (Cypress)

E2E tests validate entire user flows by interacting with the real application in a browser.

### Tools
- **Cypress**: Handles the full test lifecycle from navigation to assertion.

### Configuration
- **Base URL**: `http://localhost:3000` (defined in `cypress.config.ts`).
- **Environment**: API URL is configured via `cypress.env.json` or `cypress.config.ts`.
- **Spec Location**: Tests are located in `cypress/e2e/**/*.cy.ts`.

### Key Test Flows
- **Home Page**: Basic page load and rendering.
- **Authentication**: Login, Signup, and session persistence.
- **Manga Reader**: Page navigation and view mode toggling.

### Running E2E Tests
| Command | Description |
| :--- | :--- |
| `npm run cy:open` | Opens the interactive Cypress Test Runner. |
| `npm run cy:run` | Runs all tests headlessly. |
| `npm run test:e2e` | Starts the dev server and runs tests automatically. |

---

## ⚠️ Integration Testing (Note)

**Current Status**: Not yet implemented.

Integration tests, which would test the interaction between multiple modules (e.g., Service $\rightarrow$ Store $\rightarrow$ Component) without a full browser, are planned for future development. Currently, this gap is partially filled by:
- Unit tests for Services (using mocked API calls).
- E2E tests for full feature flows.

---

## 🚀 Testing Workflow Summary

| Level | Tool | Focus | Environment | Speed |
| :--- | :--- | :--- | :--- | :--- |
| **Unit** | Jest / RTL | Logic, Components | Node (jsdom) | Fast |
| **E2E** | Cypress | User Flows | Browser | Slow |
| **Integration**| - | Module Interaction| - | TBD |
