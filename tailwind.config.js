export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: { fontFamily: { sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'] }, colors: {
    navy: '#142D4E', aws: '#FF9900', page: '#F5F7FA', ink: '#172B4D', muted: '#64748B',
    d: { bg: '#0B1220', surf: '#172438', sec: '#111C2E', text: '#F1F5F9' } } } }
}
