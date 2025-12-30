import { supabase } from "./supabase";

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail({ to, subject, html, from }: SendEmailParams) {
  try {
    const { data, error } = await supabase.functions.invoke('send-email', {
      body: { to, subject, html, from },
    });

    if (error) throw error;
    return { success: true, data };
  } catch (error: any) {
    console.error("Error sending email via Supabase Function:", error);
    
    // Fallback logic or clear error for user
    return { 
      success: false, 
      error: error.message,
      details: "Assurez-vous que la fonction Edge 'send-email' est déployée et que la clé RESEND_API_KEY est configurée."
    };
  }
}
