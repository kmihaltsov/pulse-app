/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pulse: {
          // Brand
          primary: '#6366f1',      // indigo-500
          'primary-hover': '#4f46e5', // indigo-600
          secondary: '#8b5cf6',    // violet-500
          dark: '#1e1b4b',         // indigo-950
          light: '#e0e7ff',        // indigo-100

          // Neutrals
          background: '#f9fafb',   // gray-50
          surface: '#ffffff',      // white
          border: '#e5e7eb',       // gray-200
          text: '#111827',         // gray-900
          'text-muted': '#6b7280', // gray-500

          // Status
          success: '#16a34a',      // green-600
          'success-light': '#dcfce7', // green-100
          danger: '#dc2626',       // red-600
          'danger-light': '#fee2e2', // red-100

          // Severity (alerts)
          'severity-low': '#2563eb',       // blue-600
          'severity-low-light': '#dbeafe', // blue-100
          'severity-medium': '#ca8a04',    // yellow-600
          'severity-medium-light': '#fef9c3', // yellow-100
          'severity-high': '#ea580c',      // orange-600
          'severity-high-light': '#ffedd5', // orange-100
          'severity-critical': '#dc2626',  // red-600
          'severity-critical-light': '#fee2e2', // red-100

          // Categories (news)
          'cat-macro': '#9333ea',          // purple-600
          'cat-macro-light': '#f3e8ff',    // purple-100
          'cat-tech': '#2563eb',           // blue-600
          'cat-tech-light': '#dbeafe',     // blue-100
          'cat-crypto': '#4f46e5',         // indigo-600
          'cat-crypto-light': '#e0e7ff',   // indigo-100
          'cat-earnings': '#16a34a',       // green-600
          'cat-earnings-light': '#dcfce7', // green-100
          'cat-regulatory': '#dc2626',     // red-600
          'cat-regulatory-light': '#fee2e2', // red-100
          'cat-market': '#4b5563',         // gray-600
          'cat-market-light': '#f3f4f6',   // gray-100

          // Asset types
          stock: '#2563eb',        // blue-600
          'stock-light': '#dbeafe', // blue-100
          crypto: '#7c3aed',       // violet-600
          'crypto-light': '#ede9fe', // violet-100
        }
      }
    },
  },
  plugins: [],
}
