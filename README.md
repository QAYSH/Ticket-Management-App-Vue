# 🎫 TickBase - Vue.js Ticket Management App

A modern, responsive ticket management system built with Vue.js 3, TypeScript, and Tailwind CSS. This application provides a complete solution for creating, tracking, and managing support tickets with a beautiful, intuitive interface.

![Vue.js](https://img.shields.io/badge/Vue.js-3.5.22-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-3.4-cyan)
![Vite](https://img.shields.io/badge/Vite-4.5-build)

## 🚀 Live Demo

**Live Application:** [ticket-management-app-vue.vercel.app](https://ticket-management-app-vue.vercel.app)

**Demo Credentials:**
- Email: `user@example.com`
- Password: `password123`

## ✨ Features

### 🎨 User Interface
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Wave Background**: Custom hero section with decorative elements
- **Status Indicators**: Color-coded ticket status (Open, In Progress, Closed)
- **Real-time Validation**: Form validation with user-friendly error messages

### 🔐 Authentication & Security
- **Session Management**: JWT-like localStorage authentication
- **Protected Routes**: Automatic redirect for unauthorized access
- **Demo User**: Pre-configured demo account for testing
- **Logout Functionality**: Secure session clearing

### 🎫 Ticket Management
- **CRUD Operations**: Create, Read, Update, Delete tickets
- **Status Tracking**: Monitor ticket progress with visual indicators
- **Filtering**: Filter tickets by status (All, Open, In Progress, Closed)
- **Search & Sort**: Built-in filtering capabilities
- **Mobile-Friendly**: Optimized for mobile devices with collapsible navigation

### 🛠 Technical Features
- **TypeScript**: Full type safety and better developer experience
- **State Management**: Pinia for centralized state management
- **Vue Router**: Client-side routing with navigation guards
- **Composition API**: Modern Vue 3 composition API usage
- **Toast Notifications**: User feedback for all actions

## 🏗 Project Structure
src/
├── components/ # Reusable Vue components
│ ├── tickets/ # Ticket-specific components
│ └── ui/ # General UI components
├── composables/ # Vue composables (custom hooks)
├── views/ # Page components
├── types/ # TypeScript type definitions
├── router/ # Vue Router configuration
├── assets/ # Static assets (images, styles)
└── lib/ # Utility functions

text

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/QAYSH/Ticket-Management-App-Vue.git
   cd Ticket-Management-App-Vue
Install dependencies

bash
npm install
Start development server

bash
npm run dev
Open your browser
Navigate to http://localhost:5173

Build for Production
bash
# Build the application
npm run build

# Preview production build
npm run preview
🎯 Usage
For End Users
Get Started: Visit the landing page and click "Get Started"

Sign Up: Create a new account or use demo credentials

Dashboard: View ticket statistics and quick actions

Manage Tickets: Create, edit, and track tickets

Filter Views: Use tabs to filter by ticket status

For Developers
Component Architecture: Modular, reusable components

Type Safety: Full TypeScript integration

State Management: Centralized state with Pinia

Responsive Design: Mobile-first Tailwind CSS

🛠 Tech Stack
Frontend
Vue.js 3 - Progressive JavaScript framework

TypeScript - Type-safe JavaScript

Vite - Fast build tool and dev server

Vue Router - Official router for Vue.js

Pinia - State management library

Styling & UI
Tailwind CSS - Utility-first CSS framework

Custom CSS Variables - Consistent design system

Responsive Design - Mobile-first approach

Development Tools
ESLint - Code linting

Prettier - Code formatting

Vue DevTools - Browser debugging

📱 Responsive Design
The application is fully responsive with breakpoints:

Mobile: < 768px (stacked layout, collapsible menu)

Tablet: 768px - 1024px (2-column grid)

Desktop: > 1024px (3-column grid, full navigation)

🎨 Design System
Colors
Primary: Purple (hsl(238 76% 58%))

Status Colors:

Open: Green (hsl(142 76% 36%))

In Progress: Amber (hsl(38 92% 50%))

Closed: Gray (hsl(215 16% 47%))

Components
Cards: Rounded corners, shadows, borders

Buttons: Primary, secondary, outline variants

Forms: Consistent validation styling

Modals: Centered with backdrop

🔧 API & Data
Authentication
Mock authentication using localStorage

Session persistence across page reloads

Automatic token validation

Data Storage
Local storage for tickets and users

Real-time updates without page refresh

Data persistence between sessions

🚀 Deployment
Vercel (Recommended)
bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
Other Platforms
The app can be deployed to any static hosting service:

Netlify

GitHub Pages

Firebase Hosting

AWS S3 + CloudFront

🤝 Contributing
Fork the repository

Create a feature branch (git checkout -b feature/amazing-feature)

Commit your changes (git commit -m 'Add amazing feature')

Push to the branch (git push origin feature/amazing-feature)

Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
Vue.js Team for the amazing framework

Tailwind CSS for the utility-first CSS approach

Vercel for seamless deployment

Lucide for beautiful icons