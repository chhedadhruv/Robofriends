export default function manifest() {
  return {
    name: 'Robofriends',
    short_name: 'Robofriends',
    description: 'A gallery of unique robot friends.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1a1b2e',
    theme_color: '#667eea',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
