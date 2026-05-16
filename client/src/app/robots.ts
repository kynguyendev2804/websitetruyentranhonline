import { baseUrlNo } from '@/constant/shareItem'
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: [
                '/api/', '/page/', '/kim-login', '/kim-admin', '/about-us',
                '/contact', '/bookmark', '/privacy-policy', '/reading-history',
                '/_next/', '/search', '/manga/*/'
            ]
        },
        sitemap: baseUrlNo + '/sitemap.xml',

    }
}