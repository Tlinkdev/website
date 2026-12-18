
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://lgeteqvnnhlvjmjopigb.supabase.co'
const supabaseServiceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxnZXRlcXZubmhsdmptam9waWdiIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NjQ2OTk2OSwiZXhwIjoyMDgyMDQ1OTY5fQ.BYhoh3w0k5jz1q7Nx50GqM7qYcEMfdE6Y9xm3H7d-cU'

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function createUsers() {
  console.log('Creating users...')
  
  const users = [
    {
      email: 'admin@tlinkoperateur.com',
      password: 'admin123!',
      user_metadata: { role: 'admin' }
    },
    {
      email: 'hello@tlinkoperateur.com',
      password: 'hello',
      user_metadata: { role: 'user' }
    }
  ]

  for (const userData of users) {
    const { data, error } = await supabase.auth.admin.createUser({
      email: userData.email,
      password: userData.password,
      user_metadata: userData.user_metadata,
      email_confirm: true
    })

    if (error) {
      console.error(`Error creating user ${userData.email}:`, error.message)
    } else {
      console.log(`User ${userData.email} created successfully with ID: ${data.user.id}`)
      
      // Also sync to public.users_management for the UI
      const { error: syncError } = await supabase
        .from('users_management')
        .insert({
          id: data.user.id,
          username: userData.email.split('@')[0],
          password: userData.password,
          role: userData.user_metadata.role
        })
      
      if (syncError) {
        console.error(`Error syncing user ${userData.email} to users_management:`, syncError.message)
      }
    }
  }
}

createUsers()
