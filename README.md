# Angular 20 Professional Template - MFlow

A professional Angular 20 template for enterprise messaging and campaigns web application.

## Features

- ✅ Angular 20 with Standalone Components
- ✅ Tailwind CSS 4.0
- ✅ Complete Authentication System (JWT, Refresh Tokens)
- ✅ Security Features (XSS Protection, CSRF, Input Sanitization)
- ✅ Atomic Design Component Structure
- ✅ Dark Mode Support
- ✅ Internationalization (i18n)
- ✅ State Management with NgRx
- ✅ Comprehensive Testing Setup (Jest + Playwright)
- ✅ CI/CD Pipeline
- ✅ TypeScript Strict Mode
- ✅ ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build:prod

# Run tests
npm test

# Run E2E tests
npm run e2e
```

## Project Structure

```
src/
├── app/
│   ├── core/           # Singleton services, guards, interceptors
│   ├── shared/         # Reusable components (Atomic Design)
│   ├── features/       # Feature modules (lazy-loaded)
│   └── layouts/        # Layout components
├── assets/             # Static assets
├── styles/             # Global styles and themes
└── environments/       # Environment configurations
```

## Development

### Code Style

- Follow Angular Style Guide
- Use Prettier for formatting
- ESLint for linting
- TypeScript strict mode enabled

### Testing

- Unit tests: Jest
- E2E tests: Playwright
- Coverage target: 80%

## Security

- JWT authentication with refresh tokens
- XSS protection interceptor
- Input sanitization
- CSRF protection
- Secure headers

## License

MIT

