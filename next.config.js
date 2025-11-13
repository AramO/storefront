/** @type {import('next').NextConfig} */
const nextConfig = {
    basePath: process.env.BASE_PATH || '',
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'fakestoreapi.com',
                pathname: '/img/**',
            },
        ],
    },
}

module.exports = nextConfig