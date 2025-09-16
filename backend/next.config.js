/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,

    // If you deploy Angular frontend separately and hit the backend from a different domain,
    // configure API routes CORS here or use middleware.
    // Example: output: 'standalone' helps with Docker/container deployment
    output: 'standalone',

    // You can also expose environment variables to the frontend if needed:
    // env: {
    //   NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    // },
};

module.exports = nextConfig;
