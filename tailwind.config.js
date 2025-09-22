/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 70% 50%)',
        accent: 'hsl(320 70% 50%)',
        bg: 'hsl(220 15% 98%)',
        surface: 'hsl(0 0% 100%)',
        textPrimary: 'hsl(220 15% 15%)',
        textSecondary: 'hsl(220 15% 45%)',
        dark: {
          bg: 'hsl(220 15% 8%)',
          surface: 'hsl(220 15% 12%)',
          surfaceLight: 'hsl(220 15% 16%)',
        }
      },
      borderRadius: {
        'sm-custom': '6px',
        'md-custom': '10px',
        'lg-custom': '16px',
        'xl-custom': '24px',
      },
      spacing: {
        'sm-custom': '8px',
        'md-custom': '12px',
        'lg-custom': '20px',
        'xl-custom': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0 0% 0% / 0.08)',
        'modal': '0 8px 24px hsla(0 0% 0% / 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms linear',
        'slide-in': 'slideIn 250ms linear',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}