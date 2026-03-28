/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'ddragon.leagueoflegends.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'raw.communitydragon.org',
                pathname: '/**',
            },
        ],
    },
};

export default nextConfig;
