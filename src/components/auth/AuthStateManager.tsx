import { useCallback } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { Tables } from '@/integrations/supabase/types';

type UserProfile = Tables<'profiles'>;

export const useAuthStateManager = () => {
  const fetchUserProfile = useCallback(async (userId: string): Promise<UserProfile | null> => {
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error fetching user profile:', error);
        return null;
      }

      return profile;
    } catch (error) {
      console.error('Error in fetchUserProfile:', error);
      return null;
    }
  }, []);

  const handleAuthStateChange = useCallback(async (
    event: string, 
    session: Session | null,
    setSession: (session: Session | null) => void,
    setUser: (user: any) => void,
    setUserProfile: (profile: UserProfile | null) => void,
    setLoading: (loading: boolean) => void
  ) => {
    console.log('Auth state change:', event, session?.user?.id);
    
    if (event === 'SIGNED_OUT') {
      setSession(null);
      setUser(null);
      setUserProfile(null);
      setLoading(false);
      
      localStorage.clear();
      
      if (window.location.pathname !== '/auth') {
        window.location.href = '/auth';
      }
      return;
    }
    
    setSession(session);
    setUser(session?.user ?? null);

    if (session?.user?.id) {
      try {
        const profile = await fetchUserProfile(session.user.id);
        setUserProfile(profile);
      } catch (error) {
        console.error('Error fetching profile on auth change:', error);
        setUserProfile(null);
      }
    } else {
      setUserProfile(null);
    }
    
    setLoading(false);
  }, [fetchUserProfile]);

  return { handleAuthStateChange, fetchUserProfile };
};
