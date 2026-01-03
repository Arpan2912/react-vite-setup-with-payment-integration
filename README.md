# Viper Frontend V2

A modern React application built with Vite for the Viper platform.

## 📋 Prerequisites

- **Node.js**: >= 22.0.0 (see `.nvmrc`)
- **npm**: >= 10.0.0

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env` and configure the required variables:

```bash
cp .env.example .env
```

**Required Environment Variables:**

- `VITE_GOOGLE_CLIENT_ID` - Google OAuth client ID from [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
- `VITE_API_BASE_URL` - Backend API base URL (default: `http://localhost:3000/api/v1`)
- `VITE_RAZORPAY_KEY_ID` - Razorpay payment gateway key from [Razorpay Dashboard](https://dashboard.razorpay.com/app/keys)

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Auto-fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting without making changes

## 🏗️ Project Structure

```
src/
├── assets/          # Static assets (images, fonts)
├── components/      # Reusable UI components
│   ├── FundamentalBoard/  # FundamentalBoard feature components
│   ├── ErrorBoundary.jsx  # Global error boundary
│   ├── Header.jsx         # Application header
│   └── ...
├── contexts/        # React Context providers
│   ├── AuthContext.jsx    # Authentication state
│   └── ThemeContext.jsx   # Theme management
├── pages/           # Route-level page components
│   ├── Login.jsx
│   ├── VerifyMobile.jsx
│   ├── Profile.jsx
│   ├── Plans.jsx
│   └── FundamentalBoard.jsx
├── services/        # API and external services
│   └── api.js       # Axios instance and API calls
├── App.jsx          # Main application component
├── main.jsx         # Application entry point
└── index.css        # Global styles and Tailwind directives
```

## 🎨 Features

- **Authentication**: Google OAuth integration with mobile verification
- **Theme System**: Dynamic theming (Viper, Dark, Light modes)
- **Protected Routes**: Route-level authentication and authorization
- **Payment Integration**: Razorpay payment gateway for subscriptions
- **Error Handling**: Global error boundaries for graceful error recovery
- **Code Quality**: ESLint + Prettier with pre-commit hooks

## 🔧 Development Workflow

### Code Quality

This project uses **Husky** and **lint-staged** to enforce code quality:

- ESLint runs on all `.js` and `.jsx` files
- Prettier formats code automatically
- Pre-commit hooks prevent commits with linting errors

### Formatting

Code is automatically formatted on commit. To manually format:

```bash
npm run format
```

### Linting

Check for code quality issues:

```bash
npm run lint
```

Auto-fix issues:

```bash
npm run lint:fix
```

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 7
- **Routing**: React Router DOM 7
- **Styling**: Tailwind CSS 3
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Authentication**: Google OAuth (@react-oauth/google)
- **Code Quality**: ESLint + Prettier
- **Git Hooks**: Husky + lint-staged

## 📝 Contributing

1. Ensure Node.js version matches `.nvmrc`
2. Install dependencies: `npm install`
3. Create a feature branch
4. Make your changes
5. Run linting and formatting: `npm run lint:fix && npm run format`
6. Commit (pre-commit hooks will run automatically)
7. Push and create a pull request

## 🐛 Error Handling

The application includes a global `ErrorBoundary` component that catches React errors and displays a user-friendly error page. In development mode, detailed error information is shown for debugging.

## 📄 License

Private - All rights reserved
