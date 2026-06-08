export const profile = {
    name: 'Blerta Sopaj',
    role: 'Frontend Web Developer',
    specialty: 'JTL-Shop & Smarty Template Specialist',
    logo: 'blerta.dev',
    availability: 'Frontend Web Developer · Metzingen, Germany',
    image: '/profile/user.jfif'
}

export const heroStats = [
    { value: '4',        label: 'Years experience' },
    { value: '2022',     label: 'Started in e-commerce' },
    { value: 'JTL-Shop', label: 'Platform focus' },
    { value: 'DE · EN',  label: 'Languages' }
]

export const marqueeItems = [
    'HTML5', 'CSS3', 'JavaScript', 'Bootstrap',
    'Tailwind CSS', 'Smarty', 'JTL-Shop', 'Git',
    'Matomo', 'Google Analytics', 'Sistrix', 'Google Search Console'
]

export const aboutParagraphs = [
    "Frontend Web Developer at Metzler GmbH in Reutlingen since September 2022, working on a JTL-Shop storefront built on the Snackys template. My day-to-day is template customization in Smarty, integrating third-party plugins, and rolling out JTL-Shop and Snackys updates without breaking what already works.",
    "I've contributed to two in-house plugins — designing the UI for a product reviews module and the mobile UX for a product configurator. On the SEO side I monitor Google Search Console and Sistrix, and I maintain the rich-snippets.tpl that powers our structured data. I also built the frontend for a new checkout and set up the A/B testing infrastructure in Matomo and Google Analytics so the team could measure the rollout."
]

export const aboutFacts = [
    { label: 'Role',       value: 'Frontend Web Developer' },
    { label: 'Company',    value: 'Metzler GmbH · Reutlingen' },
    { label: 'Focus',      value: 'JTL-Shop / Snackys template' },
    { label: 'Experience', value: '4 years (since 2022)' },
    { label: 'Location',   value: 'Metzingen, Germany' }
]

export const aboutTags = [
    'Based in Metzingen',
    'EN · DE',
    'Remote / on-site',
    'Open to opportunities'
]

export const skillGroups = [
    {
        title: 'Frontend',
        paths: ['M4 4h16v16H4z', 'M4 9h16', 'M9 4v16'],
        items: ['HTML5', 'CSS3', 'JavaScript']
    },
    {
        title: 'Frameworks & Styling',
        paths: ['M4 17l6-6-6-6', 'M12 19h8'],
        items: ['Bootstrap', 'Tailwind CSS']
    },
    {
        title: 'Templating Systems',
        paths: ['M8 4h8l4 4v12H4V4z', 'M8 4v4h8', 'M8 14h8', 'M8 18h5'],
        items: ['Smarty (JTL-Shop)', 'Snackys template']
    },
    {
        title: 'E-commerce Platforms',
        paths: ['M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z', 'M3 6h18', 'M16 10a4 4 0 0 1-8 0'],
        items: ['JTL-Shop', 'Shopify (basic)', 'WordPress (basic)']
    },
    {
        title: 'Analytics & SEO',
        paths: ['M3 3v18h18', 'M7 14l4-4 4 4 5-5'],
        items: ['Google Search Console', 'Sistrix', 'Matomo', 'Google Analytics', 'Rich Snippets / structured data']
    },
    {
        title: 'Tools & Workflow',
        paths: [
            'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
            'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'
        ],
        items: ['Git', 'A/B testing setup']
    },
    {
        title: 'Learning',
        paths: ['M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'],
        items: ['Vue.js (basic)', 'TypeScript (basic)']
    }
]

export const projects = [
    {
        id: 'configurator',
        type: 'dual-image',
        imageDesktop: '/projects/configurator-desktop.png',
        imageMobile: '/projects/configurator-mobile.png',
        reverse: false,
        meta: ['Plugin UI', 'Mobile UX', 'Product configurator'],
        title: 'Product configurator UI',
        description:
            'Designed the frontend for an in-house product configurator plugin on the Metzler shop. Customers step through engraving, color, accessories and decoration options to build a custom mailbox or intercom — I designed how those steps appear and how the options stack and respond on mobile.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Smarty'],
        liveUrl: 'https://edelstahl-tuerklingel.de/',
        githubUrl: null
    },
    {
        id: 'reviews',
        type: 'single-image',
        image: '/projects/reviews-design.jpeg',
        reverse: true,
        meta: ['Plugin UI', 'Customer reviews'],
        title: 'Customer reviews plugin design',
        description:
            'Contributed the frontend design for an in-house customer reviews plugin used across product pages — review cards, rating summaries, and how reviews lay out alongside the existing product content.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Smarty'],
        liveUrl: 'https://edelstahl-tuerklingel.de/',
        githubUrl: null
    },
    {
        id: 'template',
        type: 'frame-code',
        frameLabel: 'snackys/product-card.tpl',
        reverse: false,
        meta: ['JTL-Shop', 'Smarty', 'Template maintenance'],
        title: 'Snackys template customization & shop updates',
        description:
            'Day-to-day work on the Snackys template that powers the Metzler storefront: design changes in Smarty, integrating third-party plugins, and rolling out JTL-Shop core and Snackys template updates without breaking existing customizations or layout.',
        tech: ['Smarty', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Git'],
        liveUrl: 'https://edelstahl-tuerklingel.de/',
        githubUrl: null
    },
    {
        id: 'experiments',
        type: 'frame-experiments',
        frameLabel: 'checkout · A/B · matomo → GA4',
        reverse: true,
        meta: ['Checkout', 'A/B testing', 'SEO', 'Rich snippets'],
        title: 'Checkout A/B testing & SEO improvements',
        description:
            'Built the frontend for a new checkout flow and instrumented A/B testing in Matomo, later migrated to Google Analytics, so the team could measure variants on real traffic. On the SEO side, I monitor Google Search Console and Sistrix and maintain the structured data inside rich-snippets.tpl so products surface correctly in Google results.',
        tech: ['Smarty', 'JavaScript', 'Matomo', 'GA4', 'JSON-LD', 'Search Console', 'Sistrix'],
        liveUrl: 'https://edelstahl-tuerklingel.de/',
        githubUrl: null
    }
]

export const experience = [
    {
        role: 'Frontend Web Developer',
        company: 'Metzler GmbH',
        location: 'Reutlingen, Germany',
        period: 'Sept 2022 — Present',
        highlights: [
            'Customize the Snackys template (Smarty / JTL-Shop) for the Metzler storefront — edelstahl-tuerklingel.de',
            'Roll out JTL-Shop core and Snackys template updates while preserving existing design changes',
            'Integrate third-party JTL plugins and contribute frontend design to two in-house plugins (product reviews UI, mobile product configurator UX)',
            'Build the frontend for a new checkout and instrument A/B testing in Matomo, later migrated to Google Analytics, so the team can compare variants on real traffic',
            'Maintain and improve the rich-snippets.tpl that powers product structured data, and monitor results in Google Search Console',
            'Track SEO performance and visibility in Sistrix and fix issues surfaced there',
            'Ensure mobile responsiveness and cross-browser consistency across product, category and checkout pages',
            'Use Git for version control and collaborate closely with backend and UX teammates'
        ]
    }
]

export const contactLinks = [
    { label: 'Email',    value: 'sopajblerta5@gmail.com',       href: 'mailto:sopajblerta5@gmail.com' },
    { label: 'LinkedIn', value: 'linkedin.com/in/blerta-sopaj', href: 'https://de.linkedin.com/in/blerta-sopaj-89a783224' },
    { label: 'GitHub',   value: 'github.com/blsopaj',           href: 'https://github.com/blsopaj' }
]
