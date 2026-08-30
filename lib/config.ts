// Configuration for production mode
export const CONFIG = {
  // Authentication is always delegated to Supabase. Do not add client-side
  // test passwords here: browser bundles are public by design.
  USE_HARDCODED_AUTH: false,
}

// Environment check
export const isDevelopment = process.env.NODE_ENV === 'development'
export const isProduction = process.env.NODE_ENV === 'production'

// Display testing mode warning
export const showTestingWarning = CONFIG.USE_HARDCODED_AUTH && isDevelopment
