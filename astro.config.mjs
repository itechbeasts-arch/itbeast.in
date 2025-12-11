// D:\DAILY STUFFS\IT BEAST\IT BEAST WEBSITE\ITBEAST.IN\astro.config.mjs

import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap'; // Good practice for SEO

// Define the component structure for content collections
// This is not strictly necessary but helps IntelliSense
// import mdx from "@astrojs/mdx"; 

export default defineConfig({
    // --- CRITICAL FIX FOR TypeError: Invalid URL ---
    // Sets the base URL for asset handling and canonical links.
    site: 'http://localhost:4321', 
    // -----------------------------------------------

    // Sets the base path for your project if it's not at the root of the domain (optional)
    // base: '/', 

    // Integrations are external features you add to Astro (like Tailwind)
    integrations: [
        tailwind({
            // Apply Tailwind to all .astro and .md files
            applyBaseStyles: true,
        }),
        // sitemap(), // Enable this once you deploy or want to generate a sitemap
        
        // Uncomment if you use MDX for some posts (not strictly needed yet)
        // mdx(), 
    ],
    
    // Output configuration (useful for deployment)
    output: 'static', // Recommended for static sites
});