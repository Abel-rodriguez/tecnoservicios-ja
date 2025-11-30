import React, { useState, useEffect, useCallback, createContext, useContext, FC, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { Tables } from '@/integrations/supabase/types';
import { toast } from 'sonner';
import { useAuthStateManager } from './AuthStateManager';

type UserProfile = Tables<'profiles'>;

interface AuthContextType {
  user: User | null;
  session: Session | null;
  userProfile: UserProfile | null;
  userRole: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  isLoading: boolean;
  hasRole: boolean;
  signUp: (email: string, password: string, userData: { 
    nombre: string; 
    apellido: string; 
    username: string; 
  }) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error: any }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const { handleAuthStateChange, fetchUserProfile } = useAuthStateManager();

  const refreshProfile = useCallback(async () => {
    if (user?.id) {
      const profile = await fetchUserProfile(user.id);
      setUserProfile(profile);
    }
  }, [user?.id, fetchUserProfile]);

  useEffect(() => {
    let mounted = true;
    let authSubscription: any = null;
    
    const initializeAuth = async () => {
      try {
        console.log('🔐 Initializing auth...');
        
        authSubscription = supabase.auth.onAuthStateChange((event, session) => {
          if (mounted) {
            handleAuthStateChange(
              event, 
              session, 
              setSession, 
              setUser, 
              setUserProfile, 
              setLoading
            );
          }
        });

        const { data: { session: currentSession }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('❌ Error getting session:', error);
          if (error.message.includes('refresh_token_not_found') || 
              error.message.includes('Invalid Refresh Token')) {
            console.log('🧹 Clearing invalid session...');
            await supabase.auth.signOut();
            localStorage.clear();
          }
          if (mounted) {
            setLoading(false);
          }
          return;
        }
        
        if (mounted) {
          if (currentSession?.user?.id) {
            console.log('✅ Valid session found, fetching profile...');
            setSession(currentSession);
            setUser(currentSession.user);
            
            try {
              const profile = await fetchUserProfile(currentSession.user.id);
              if (mounted) {
                setUserProfile(profile);
              }
            } catch (profileError) {
              console.error('❌ Error fetching initial profile:', profileError);
            }
          }
          setLoading(false);
        }
      } catch (error) {
        console.error('❌ Error initializing auth:', error);
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initializeAuth();
    
    return () => {
      mounted = false;
      if (authSubscription?.data?.subscription) {
        authSubscription.data.subscription.unsubscribe();
      }
    };
  }, [handleAuthStateChange, fetchUserProfile]);

  const signUp = async (email: string, password: string, userData: { 
    nombre: string; 
    apellido: string; 
    username: string; 
  }) => {
    try {
      setLoading(true);
      const redirectUrl = `${window.location.origin}/dashboard`;
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            nombre: userData.nombre,
            apellido: userData.apellido,
            username: userData.username,
            rol: 'sin_rol'
          }
        }
      });

      if (error) {
        console.error('❌ Error en signup:', error);
        toast.error(`Error al crear cuenta: ${error.message}`);
        return { error };
      }

      // Verificar si necesita confirmación de email
      if (data.user && !data.session) {
        console.log('📧 Usuario creado, esperando confirmación de email...');
        toast.success('Cuenta creada. Por favor verifica tu correo electrónico.');
      } else if (data.session) {
        console.log('✅ Usuario creado y sesión iniciada automáticamente');
        toast.success('Cuenta creada exitosamente');
      }

      return { error: null };
    } catch (error) {
      console.error('❌ Error inesperado en signUp:', error);
      toast.error('Error inesperado al crear cuenta');
      return { error };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        toast.error(`Error al iniciar sesión: ${error.message}`);
        return { error };
      }

      if (data.user) {
        toast.success('Sesión iniciada exitosamente');
      }
      
      return { error: null };
    } catch (error) {
      console.error('Error in signIn:', error);
      toast.error('Error inesperado al iniciar sesión');
      return { error };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      console.log('🚪 Signing out...');
      
      setUser(null);
      setSession(null);
      setUserProfile(null);
      setLoading(false);
      
      localStorage.clear();
      
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Error signing out:', error);
        toast.error('Error al cerrar sesión');
      } else {
        toast.success('Sesión cerrada exitosamente');
      }
      setTimeout(() => {
        if (window.location.pathname !== '/auth') {
          window.location.href = '/auth';
        }
      }, 100);
      
    } catch (error) {
      console.error('Error in signOut:', error);
      toast.error('Error inesperado al cerrar sesión');
    }
  };

  const logout = signOut;

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user?.id) {
      return { error: new Error('No user logged in') };
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single();

      if (error) {
        console.error('Error updating profile:', error);
        return { error };
      }

      setUserProfile(data);
      return { error: null };
    } catch (error) {
      console.error('Error in updateProfile:', error);
      return { error };
    }
  };

  const isAuthenticated = !!session && !!user;
  const userRole = userProfile?.rol || null;
  const hasRole = userRole !== null && userRole !== 'sin_rol';

  const value: AuthContextType = {
    user,
    session,
    userProfile,
    userRole,
    isAuthenticated,
    loading,
    isLoading: loading,
    hasRole,
    signUp,
    signIn,
    signOut,
    logout,
    updateProfile,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
