import type { NextConfig } from "next";

const isNetlifyDomain = process.env.URL?.includes("netlify.app");

const nextConfig: NextConfig = {
  output: 'standalone',

  allowedDevOrigins: ['192.168.0.195'],

  basePath: process.env.BASEPATH_PREFIX === "/" ? "" : process.env.BASEPATH_PREFIX,
	
	assetPrefix: process.env.ASSET_PREFIX === "/" ? "" : process.env.ASSET_PREFIX,
  
 	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'www.centuryrealestate.in',
				port: '',
				pathname: '/**'
			},
      {
				protocol: 'https',
				hostname: 'commercial.centuryrealestate.in',
				port: '',
				pathname: '/**'
			}
		]
	},

  experimental: {
    agentFeedback: true,
  },
  
  cacheComponents: false,
  
  partialPrefetching: false,
  
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async headers() {
		const headers = [];
		
		if (isNetlifyDomain) {
			headers.push({
				source: "/(.*)",
				headers: [
					{
						key: "X-Robots-Tag",
						value: "noindex, nofollow"
					},
				],
			});
		}

		return headers;
	},

  async redirects() {
		return [
			{
				source: "/projects",
				destination: "/portfolio",
				permanent: true,
			},
			{
				source: "/why-you-should-invest-in-a-single-property",
				destination: "/news/why-you-should-invest-in-a-single-property",
				permanent: true,
			},
			{
				source: "/how-to-maximize-profit-from-a-single-property",
				destination: "/news/how-to-maximize-profit-from-a-single-property",
				permanent: true,
			},
			{
				source: "/interior-insights-kate-marker-interiors",
				destination: "/news/interior-insights-kate-marker-interiors",
				permanent: true,
			},
			{
				source: "/the-benefits-of-owning-a-single-property",
				destination: "/news/the-benefits-of-owning-a-single-property",
				permanent: true,
			},
			{
				source: "/first-time-guide-to-buying-a-single-property",
				destination: "/news/first-time-guide-to-buying-a-single-property",
				permanent: true,
			}
		];
	},
};

export default nextConfig;
