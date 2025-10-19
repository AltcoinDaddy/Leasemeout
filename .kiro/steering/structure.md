# Project Structure

## Directory Organization

```
├── app/                    # Next.js App Router pages
│   ├── earnings/          # Earnings dashboard page
│   ├── marketplace/       # NFT marketplace page
│   ├── my-listings/       # User's NFT listings page
│   ├── nft/[id]/         # Dynamic NFT detail pages
│   ├── rentals/          # User's rental history page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout component
│   └── page.tsx          # Homepage
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui component library
│   ├── navigation.tsx    # Main navigation component
│   └── *.tsx            # Feature-specific components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and configurations
│   ├── actions/         # Server actions for data fetching
│   ├── types.ts         # TypeScript type definitions
│   ├── utils.ts         # Utility functions
│   └── wallet-context.tsx # Wallet state management
├── public/              # Static assets (images, icons)
└── styles/              # Additional CSS files
```

## Naming Conventions

- **Files**: kebab-case for all files (`nft-detail-client.tsx`)
- **Components**: PascalCase for component names (`CreateListingDialog`)
- **Directories**: kebab-case for folders (`my-listings`)
- **Types**: PascalCase for interfaces (`NFT`, `Listing`)

## Component Architecture

- **Page Components**: Located in `app/` directory, handle routing
- **UI Components**: Reusable components in `components/ui/`
- **Feature Components**: Business logic components in `components/`
- **Loading States**: Each page has a corresponding `loading.tsx`

## Path Aliases

- `@/components` → `./components`
- `@/lib` → `./lib`
- `@/hooks` → `./hooks`
- `@/` → project root

## Key Patterns

- Client components marked with `"use client"` directive
- Server actions in `lib/actions/` for data operations
- Custom hooks for state management and API calls
- Consistent use of shadcn/ui components for UI consistency