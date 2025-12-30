import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

    try {
      const { to, subject, html, from } = await req.json()
      
      console.log(`Sending email to: ${to}, subject: ${subject}`)

      if (!RESEND_API_KEY) {
        throw new Error('RESEND_API_KEY is not set in environment variables')
      }

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: from || 'T-Link Support <onboarding@resend.dev>',
          to: Array.isArray(to) ? to : [to],
          subject: subject,
          html: html,
        }),
      })

      const data = await res.json()
      console.log('Resend API response:', data)

      if (!res.ok) {
        throw new Error(data.message || 'Error from Resend API')
      }

      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    } catch (error) {
      console.error('Error in send-email function:', error)
      return new Response(JSON.stringify({ error: error.message }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }
})
