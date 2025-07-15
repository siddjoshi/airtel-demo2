<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Airtel Website Clone - Copilot Instructions

This is a React application built with Vite, Tailwind CSS, and Heroicons that mimics the Airtel website design.

## Architecture Overview

**Component Structure**: Single-page application with linear component flow: `App.jsx` → `Header` → `HeroSection` → `ServicesSection` → `Footer`. No routing implemented - all navigation is handled via dummy functions that log to console.

**Key Dependencies**: React 19.1.0, Vite 7.0.4, Tailwind CSS 4.1.11, Heroicons 2.2.0. Uses ES modules (`"type": "module"` in package.json).

## Development Workflow

**Start Development**: `npm run dev` (runs on port 5173 by default, auto-increments if occupied)
**Build**: `npm run build` (outputs to `dist/`)
**Preview**: `npm run preview` (serves built files)

**PostCSS Configuration**: Uses `@tailwindcss/postcss` plugin, not direct tailwindcss import. Configuration in `postcss.config.js`.

## Project-Specific Patterns

### Component Architecture
- All components are functional with hooks (no class components)
- Each component has its own event handler functions prefixed with `handle*`
- All interactive elements use dummy functions that `console.log` for testing
- Example pattern from `Header.jsx`:
  ```jsx
  const handleNavClick = (item) => {
    console.log(`Navigation clicked: ${item}`);
    // Add navigation logic here
  };
  ```

### Responsive Design Pattern
- Mobile-first approach with Tailwind breakpoints (`md:`, `lg:`)
- Custom responsive navigation hook: `useResponsiveNavigation()` in `src/hooks/`
- Breakpoint convention: `<768px` is mobile, `>=768px` shows desktop navigation
- Mobile menu pattern: hamburger icon toggles full-screen overlay menu

### Styling Conventions
- Custom Airtel brand colors in `tailwind.config.js`: `airtel-red` (#E31E24), `airtel-dark` (#333333)
- Consistent spacing: `space-x-*`, `space-y-*` for component spacing
- Hover states: Always include `hover:` variants for interactive elements
- Transition pattern: `transition-colors duration-200` for smooth interactions

### Image Handling
- Placeholder images via `src/utils/imageHelpers.js`
- Uses `https://via.placeholder.com` with Airtel brand colors
- Pattern: `getPlaceholderImage(width, height, text)` returns branded placeholder URL
- Ready for replacement with actual Airtel assets

### Component File Structure
```
src/
├── components/        # Main UI components
├── hooks/            # Custom React hooks (responsive navigation)
├── utils/            # Helper functions (image placeholders)
├── App.jsx           # Main layout component
├── index.css         # Tailwind imports only
└── main.jsx          # React entry point
```

## Key Integration Points

**Heroicons Usage**: Import specific icons from `@heroicons/react/24/outline` and `@heroicons/react/20/solid`
**Tailwind Classes**: Use utility classes, avoid custom CSS. All styling in className props.
**Event Handling**: All user interactions currently log to console - replace with actual navigation/API calls as needed.

## Testing/Debugging Approach
- Console logging is the primary debugging method for user interactions
- Use browser dev tools to inspect Tailwind classes and responsive behavior
- Test mobile responsiveness at 768px breakpoint
- Verify all hover states and transitions work smoothly

## Common Tasks
- **Add new service**: Update `services` array in `ServicesSection.jsx`
- **Modify navigation**: Update navigation arrays in `Header.jsx`
- **Change branding**: Update colors in `tailwind.config.js`
- **Add new section**: Create component in `src/components/`, import in `App.jsx`
