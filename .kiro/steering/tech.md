# Technology Stack

## Framework & Runtime
- **Next.js 15.2.4**: React framework with App Router
- **React 19**: UI library with React Server Components (RSC)
- **TypeScript 5**: Static typing throughout the codebase
- **Node.js**: Runtime environment

## UI & Styling
- **Tailwind CSS 4.1.9**: Utility-first CSS framework
- **shadcn/ui**: Component library based on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility
- **Lucide React**: Icon library
- **next-themes**: Dark/light theme support

## State Management & Forms
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation
- **Custom React Context**: Wallet state management

## Build System & Tools
- **pnpm**: Package manager (preferred over npm/yarn)
- **PostCSS**: CSS processing
- **ESLint**: Code linting

## Common Commands

```bash
# Development
pnpm dev              # Start development server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint

# Package management
pnpm install          # Install dependencies
pnpm add <package>    # Add new dependency
```

## Configuration Notes
- TypeScript build errors are ignored in production (`ignoreBuildErrors: true`)
- Images are unoptimized for deployment flexibility
- Path aliases configured with `@/*` pointing to project root
- CSS variables enabled for theming support