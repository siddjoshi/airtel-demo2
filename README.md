# Airtel Website Clone

A responsive web application that mimics the Airtel website design using modern React, Tailwind CSS, and Heroicons.

## Features

- **Responsive Design**: Mobile-first approach with collapsible navigation
- **Modern UI**: Clean, professional design matching Airtel's branding
- **Interactive Elements**: Hover effects, smooth transitions, and user-friendly interactions
- **Component-Based**: Modular React components for easy maintenance
- **Tailwind CSS**: utility-first CSS framework for rapid styling
- **Heroicons**: Beautiful SVG icons for enhanced UI

## Tech Stack

- **React**: JavaScript library for building user interfaces
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Heroicons**: Beautiful hand-crafted SVG icons
- **React Router**: For navigation (if needed)

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Main navigation header
│   ├── HeroSection.jsx     # Hero section with referral program
│   ├── ServicesSection.jsx # Services showcase
│   └── Footer.jsx          # Footer with links and social media
├── App.jsx                 # Main application component
├── index.css               # Tailwind CSS imports
└── main.jsx               # Application entry point
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

To build for production:

```bash
npm run build
```

## Features Implemented

### Header
- Top navigation bar with INDIVIDUAL, BUSINESS, INVESTOR links
- Main navigation with service categories
- Responsive mobile menu with hamburger icon
- Account button with hover effects

### Hero Section
- Prominent referral program announcement
- Call-to-action button
- Slide navigation controls
- WhatsApp integration button

### Services Section
- Service icons with hover effects
- Responsive grid layout
- Interactive service cards
- Additional help section

### Footer
- Comprehensive footer with multiple sections
- Social media links
- Contact information
- App download links
- Legal links

## Customization

### Colors
The application uses custom Airtel brand colors defined in `tailwind.config.js`:
- `airtel-red`: #E31E24
- `airtel-dark`: #333333

### Components
All components are designed to be reusable and easily customizable. Each component includes:
- Proper prop handling
- Accessibility features
- Responsive design
- Hover states and animations

## Dummy Functions

All interactive elements use dummy functions that log to the console. Replace these with actual functionality as needed:
- Navigation handlers
- Button click handlers
- Social media links
- Service interactions

## Browser Support

The application supports all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## License

This project is for demonstration purposes only.+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
