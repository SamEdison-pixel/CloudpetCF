import type { NextConfig } from 'next';

/**
 * Cloudflare Pages 静态导出配置
 * 完全禁用 SSR，确保纯静态 HTML 输出
 */
const nextConfig: NextConfig = {
  // 静态导出 - 将页面生成为静态 HTML
  output: 'export',
  
  // 不使用 trailingSlash，生成扁平化 URL
  // 例如: buyer.html 而不是 buyer/index.html
  
  // 图片配置 - 静态导出必须禁用图片优化
  images: {
    unoptimized: true,
  },
  
  // Turbopack 配置
  turbopack: {
    root: './',
  },
};

export default nextConfig;
