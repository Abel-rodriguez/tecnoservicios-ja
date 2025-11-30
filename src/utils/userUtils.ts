import { supabase } from "@/integrations/supabase/client";

export async function getCurrentUserName(): Promise<string | null> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;
    
    const { data: profile } = await supabase
      .from('profiles')
      .select('nombre, apellido')
      .eq('id', user.id)
      .single();
    
    if (!profile) return null;
    
    return `${profile.nombre} ${profile.apellido}`;
  } catch (error) {
    console.error('Error getting current user name:', error);
    return null;
  }
}
