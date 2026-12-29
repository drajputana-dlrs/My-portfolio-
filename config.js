// ============================================================
// DLR PORTFOLIO — MASTER CONFIGURATION & PLUG-AND-PLAY CONTROL
// Path: dlr-portfolio/config.js
// ============================================================

export const SITE_CONFIG = {
  // 1. Supabase Public Connection (Safe for frontend with RLS enabled)
  supabase: {
    url: 'https://yipxwktgpcfcvnfqarcb.supabase.co',
    publishableKey: 'sb_publishable_DfTSg4XaBw4h8_iHOWC7ow_LmgDlPVv',
    mediaBucket: 'dlr-media'
  },

  // 2. Branding & Theme Settings
  site: {
    brandName: 'DLR Portfolio',
    pageTitle: 'DLR Portfolio — Projects, Tools & Live Hub',
    defaultTheme: 'dark', // Opens in Dark Mode by default ('dark' | 'light')
    themeStorageKey: 'dlr_portfolio_theme',
    footerText: 'Built with Modular Plug & Play Architecture'
  },

  // 3. Plug & Play Modules (Local defaults; synced globally via Admin Panel)
  // Set any module to false to disable it cleanly without breaking the site
  modules: {
    intro: true,
    projects: true,
    feedback: true,
    liveChat: true
  },

  // Metadata for Admin Module Manager & Navbar
  moduleMeta: {
    intro: {
      label: 'Intro & Bio',
      description: 'Hero profile card, bio, and social links',
      navLabel: 'Intro',
      sectionId: 'module-intro'
    },
    projects: {
      label: 'Projects Showcase',
      description: 'Projects grid, search/filter, popup & More Details page',
      navLabel: 'Projects',
      sectionId: 'module-projects'
    },
    feedback: {
      label: 'Feedback & Comments',
      description: 'Public star rating board with Admin replies',
      navLabel: 'Feedback',
      sectionId: 'module-feedback'
    },
    liveChat: {
      label: 'Floating Live Chat',
      description: 'Real-time online count, Public chat & Private For Admin inbox',
      navLabel: null,
      sectionId: 'module-live-chat'
    }
  },

  // 4. Default Fallback Data (Used before first DB save)
  defaults: {
    profile: {
      brand_name: 'DLR Portfolio',
      full_name: 'Deepak Lodhi Rajput',
      tagline: 'Web Developer & Tech Builder',
      bio: 'Building fast, mobile-first web apps, practical digital tools, and clean user experiences.',
      location: 'Agra, India',
      avatar_url: '',
      social_links: {
        github: '',
        linkedin: '',
        instagram: '',
        email: '',
        whatsapp: ''
      }
    },
    projectCategories: ['Web', 'Tools', 'Apps', 'Freelance', 'Security'],
    projectStatuses: ['Live', 'In Progress', 'Prototype', 'Archived'],
    feedbackTags: ['Feedback', 'Suggestion', 'Appreciation', 'Bug']
  },

  // 5. Floating Live Chat & Anti-Spam Rules (Synced with Supabase triggers)
  chat: {
    guestPrefix: 'DLR', // Auto name format: DLR_XXXX (+ locked #tag)
    maxNameLength: 30,
    maxWords: 200,
    maxChars: 2000,
    cooldownSeconds: 4,
    publicHistoryLimit: 80,
    privateHistoryLimit: 150,
    presenceChannel: 'dlr-online-presence',
    nameStorageKey: 'dlr_visitor_display_name',
    reservedNames: [
      'admin',
      'owner',
      'dlradmin',
      'dlrowner',
      'officialadmin',
      'superadmin',
      'moderator',
      'system'
    ]
  },

  // 6. Client-Side Image Auto-Compression Settings (Saves Free Storage)
  media: {
    maxWidth: 1280,
    maxHeight: 1280,
    quality: 0.82,
    maxFileSizeMB: 5,
    maxGalleryImages: 8
  }
};
