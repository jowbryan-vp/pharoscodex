import type { MetadataRoute } from 'next'

import { PRODUCT_DESCRIPTION, PRODUCT_NAME } from '@/config/product'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: PRODUCT_NAME,
    short_name: PRODUCT_NAME,
    description: PRODUCT_DESCRIPTION,
    start_url: '/dashboard',
    display: 'standalone',
    background_color: '#f6f7f8',
    theme_color: '#146b4f',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
