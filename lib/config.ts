// Configuration for production mode
export const CONFIG = {
  // Set to true for hardcoded authentication (testing)
  // Set to false for real Supabase authentication
  USE_HARDCODED_AUTH: false,
  
  // Hardcoded test credentials (disabled in production)
  TEST_ACCOUNTS: {
    admin: {
      email: 'admin@test.com',
      password: 'admin123',
      role: 'admin' as const
    },
    student: {
      email: 'student@test.com',
      password: 'student123',
      role: 'student' as const
    }
  }
}

// Environment check
export const isDevelopment = process.env.NODE_ENV === 'development'
export const isProduction = process.env.NODE_ENV === 'production'

// Display testing mode warning
export const showTestingWarning = CONFIG.USE_HARDCODED_AUTH && isDevelopment