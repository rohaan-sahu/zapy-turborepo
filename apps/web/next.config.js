/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        allowedDevOrigins:[`${process.env.MY_NETWORK_IP}:3000`],
    }
};

export default nextConfig;
