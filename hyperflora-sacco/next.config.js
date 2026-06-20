/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow ngrok domain for hot reload in development
  // Update this with your specific ngrok URL each time
  allowedDevOrigins: [
    'unposed-talitha-overnumerous.ngrok-free.dev',
    '172.31.112.1',
  ],
};

module.exports = nextConfig;
