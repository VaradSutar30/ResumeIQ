/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tells Next.js to leave this package alone on the server
  serverExternalPackages: ['pdfjs-dist'], 
  
  // Note: If you are on an older version of Next.js 14, it might need to go in experimental:
  // experimental: {
  //   serverComponentsExternalPackages: ['pdfjs-dist']
  // }
};




export default nextConfig;