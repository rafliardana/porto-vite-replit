# Portfolio Website

## Overview

This is a personal portfolio website built as a static single-page application (SPA). The project showcases a developer's work, skills, and contact information through a modern, responsive web interface. It uses Vite as a build tool and development server for fast development and optimized production builds.

The application features smooth scrolling navigation, responsive design with mobile hamburger menu, intersection observer animations, and a contact form. The codebase is minimal and focused on vanilla JavaScript with no heavy frameworks, making it lightweight and performant.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Single-Page Application (SPA) Pattern**
- The website uses a single HTML file (`index.html`) with multiple sections that act as different "pages"
- Navigation is handled through anchor links that scroll to different sections
- **Rationale**: Provides a seamless user experience without page reloads, ideal for portfolio websites where smooth transitions enhance the visual appeal
- **Pros**: Fast navigation, smooth transitions, simple deployment
- **Cons**: Limited SEO optimization (though acceptable for personal portfolios)

**Vanilla JavaScript Approach**
- No frontend frameworks (React, Vue, etc.) are used
- Direct DOM manipulation for interactivity
- **Rationale**: For a simple portfolio site, vanilla JS keeps the bundle size minimal and performance optimal
- **Alternatives Considered**: React or Vue could provide better state management for more complex features, but would add unnecessary overhead for this use case
- **Pros**: Minimal dependencies, faster load times, easier to understand and maintain
- **Cons**: More verbose code for complex interactions, less structured than framework-based approaches

**CSS Custom Properties (CSS Variables)**
- Global design tokens defined in `:root` for colors and theming
- **Rationale**: Enables easy theme customization and consistent styling across components
- **Pros**: Centralized styling configuration, easy to modify theme colors
- **Cons**: Limited browser support for older browsers (though modern browser support is excellent)

**Responsive Design**
- Mobile-first responsive approach with hamburger menu
- CSS media queries for different screen sizes
- **Rationale**: Ensures the portfolio is accessible on all devices, critical for reaching the widest audience
- **Pros**: Works on all device sizes, improves user experience
- **Cons**: Requires additional CSS and JavaScript for mobile menu functionality

### Build System

**Vite as Development Server and Bundler**
- Vite v7.2.2 used for development server and production builds
- Configured to run on host `0.0.0.0` and port `5000`
- **Rationale**: Vite provides lightning-fast hot module replacement (HMR) during development and optimized builds for production
- **Alternatives Considered**: Webpack (more established but slower), Parcel (simpler but less configurable)
- **Pros**: Extremely fast development server, optimized production builds, minimal configuration required
- **Cons**: Relatively newer than Webpack (though widely adopted now)

**Module-Based Architecture**
- JavaScript and CSS imported as ES modules
- Main entry point: `src/main.js`
- Styles: `src/style.css`
- **Rationale**: Modular approach allows for better code organization and Vite can optimize the bundle
- **Pros**: Better code organization, tree-shaking for unused code
- **Cons**: Requires build step (not a pure static site)

### Interaction Patterns

**Smooth Scroll Navigation**
- Custom JavaScript implementation for smooth scrolling to sections
- Offset calculation to account for fixed navbar
- **Rationale**: Enhances user experience with smooth transitions between sections
- **Pros**: Professional feel, better UX than default jump scrolling
- **Cons**: May be distracting for users who prefer instant navigation

**Intersection Observer API**
- Used for scroll-triggered animations
- Elements fade in and slide up when they enter viewport
- **Rationale**: Modern, performant way to trigger animations based on scroll position
- **Alternatives Considered**: Scroll event listeners (less performant), CSS-only animations (less flexible)
- **Pros**: Performant, non-blocking, easy to implement
- **Cons**: Requires JavaScript enabled

**Form Handling**
- Contact form with client-side validation and preventDefault
- Currently shows alert (demo mode)
- **Rationale**: Placeholder for future backend integration or email service
- **Pros**: Simple demonstration of form functionality
- **Cons**: Not functional for actual contact submissions (needs backend or service integration)

## External Dependencies

### Build Tools

**Vite (v7.2.2)**
- Purpose: Development server with HMR and production bundler
- Why chosen: Fast development experience, optimized builds, minimal configuration
- Integration: Configured via `vite.config.js` with custom host and port settings

### Runtime Dependencies

**None**
- The application has zero runtime dependencies in production
- All functionality is implemented with vanilla JavaScript and CSS
- **Rationale**: Keeps bundle size minimal and reduces potential security vulnerabilities

### Development Dependencies

**esbuild (via Vite)**
- Purpose: JavaScript/CSS bundling and minification
- Why chosen: Comes bundled with Vite, extremely fast build times
- Integration: Automatically used by Vite during build process

### Potential Future Integrations

Based on the contact form implementation, the following integrations may be added:

**Email Service** (e.g., EmailJS, Formspree, SendGrid)
- Purpose: Handle contact form submissions
- Status: Not currently implemented (form is demo-only)

**Backend API** (Optional)
- Purpose: Could be added to handle form submissions or dynamic content
- Status: Currently a static site with no backend

**Analytics** (e.g., Google Analytics, Plausible)
- Purpose: Track visitor metrics
- Status: Not currently implemented

### Database

**Not Applicable**
- This is a static portfolio website with no database
- All content is statically rendered with no backend data storage requirements