import React, { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { Navigate, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Building2, Moon, Sun, Eye, EyeOff, Monitor } from 'lucide-react';
import { useLocalTheme } from '@/hooks/useLocalTheme';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { ForgotPasswordDialog } from '@/components/auth/ForgotPasswordDialog';
import { MagicLinkDialog } from '@/components/auth/MagicLinkDialog';

interface SignUpFormValues {
  email: string;
  password: string;
  nombre: string;
  apellido: string;
  username: string;
}

interface LoginFormValues {
  email: string;
  password: string;
}

const Auth = () => {
  const { signIn, signUp, loading, isAuthenticated, session } = useAuth();
  const { theme, toggleTheme } = useLocalTheme();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showForgotPasswordDialog, setShowForgotPasswordDialog] = useState(false);
  const [showMagicLinkDialog, setShowMagicLinkDialog] = useState(false);

  // Form for signup
  const signupForm = useForm<SignUpFormValues>({
    defaultValues: {
      email: '',
      password: '',
      nombre: '',
      apellido: '',
      username: '',
    }
  });

  // Form for login
  const loginForm = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
    }
  });

  // Validación de nombres sin números
  const validateName = (value: string) => {
    if (/\d/.test(value)) {
      return 'El nombre no puede contener números';
    }
    return true;
  };

  // Fetch system configuration
  const { data: systemConfig } = useQuery({
    queryKey: ['systemConfig'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('configuracion_sistema')
        .select('nombre_sistema, nombre_empresa')
        .single();
      
      if (error) throw error;
      return data;
    },
    retry: 1,
  });

  // Check for auth callbacks (recovery, magic link, etc.)
  useEffect(() => {
    const checkAuthCallback = async () => {
      const hash = window.location.hash;
      console.log('🔍 Checking URL hash:', hash);
      
      if (!hash || hash === '#') {
        console.log('No hash found in URL');
        return;
      }
      
      const hashParams = new URLSearchParams(hash.substring(1));
      const type = hashParams.get('type');
      const accessToken = hashParams.get('access_token');
      const refreshToken = hashParams.get('refresh_token');
      const errorCode = hashParams.get('error_code');
      const errorDescription = hashParams.get('error_description');
      
      console.log('📝 Hash params:', {
        type,
        hasAccessToken: !!accessToken,
        hasRefreshToken: !!refreshToken,
        errorCode,
        errorDescription
      });
      
      // Si hay error, mostrarlo
      if (errorCode) {
        console.error('❌ Auth error:', errorCode, errorDescription);
        toast({
          title: 'Error de autenticación',
          description: errorDescription || 'Ocurrió un error al iniciar sesión',
          variant: 'destructive',
        });
        // Limpiar el hash
        window.history.replaceState({}, document.title, window.location.pathname);
        return;
      }
      
      // Si es un recovery token, mostrar formulario de reset
      if (type === 'recovery') {
        console.log('🔑 Recovery token detected');
        setIsResettingPassword(true);
        setShowForgotPassword(false);
        setIsLogin(false);
        return;
      }
      
      // Si hay access token (magic link, signup confirmation, etc.)
      if (accessToken) {
        console.log('✨ Access token detected, type:', type);
        
        // Establecer la sesión manualmente con los tokens
        try {
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken || '',
          });
          
          if (error) {
            console.error('❌ Error setting session:', error);
            toast({
              title: 'Error',
              description: 'No se pudo iniciar sesión. Intenta de nuevo.',
              variant: 'destructive',
            });
          } else {
            console.log('✅ Session set successfully:', data);
            toast({
              title: '¡Bienvenido!',
              description: 'Has iniciado sesión exitosamente',
            });
          }
        } catch (err) {
          console.error('❌ Exception setting session:', err);
        }
        
        // Limpiar el hash de la URL
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    };

    checkAuthCallback();
  }, [toast]);

  // Handle authenticated users - pero NO durante reset de contraseña
  useEffect(() => {
    if (isAuthenticated && session && !isResettingPassword) {
      console.log('✅ User authenticated, redirecting to dashboard');
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, session, navigate, isResettingPassword]);

  // If already authenticated and NOT resetting password, show loading while redirecting
  if (isAuthenticated && session && !isResettingPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-sm text-muted-foreground">Redirigiendo...</p>
        </div>
      </div>
    );
  }

  const handleLoginSubmit = async (data: LoginFormValues) => {
    setError(null);
    
    try {
      const result = await signIn(data.email, data.password);

      if (result.error) {
        let errorMessage = result.error.message;
        
        // Customize error messages
        if (errorMessage.includes('Invalid login credentials')) {
          errorMessage = 'Credenciales inválidas. Verifica tu email y contraseña.';
        }
        
        setError(errorMessage);
      }
    } catch (error) {
      console.error('Auth error:', error);
      setError('Error inesperado. Inténtalo de nuevo.');
    }
  };

  const handleSignUpSubmit = async (data: SignUpFormValues) => {
    setError(null);
    
    try {
      const result = await signUp(data.email, data.password, {
        nombre: data.nombre.trim(),
        apellido: data.apellido.trim(),
        username: data.username.trim()
      });

      if (result.error) {
        let errorMessage = result.error.message;
        
        // Customize error messages
        if (errorMessage.includes('User already registered')) {
          errorMessage = 'Ya existe una cuenta con este email.';
        } else if (errorMessage.includes('Password should be at least')) {
          errorMessage = 'La contraseña debe tener al menos 6 caracteres.';
        } else if (errorMessage.includes('Unable to validate email address')) {
          errorMessage = 'Email inválido. Verifica el formato.';
        }
        
        setError(errorMessage);
      } else {
        setError(null);
        signupForm.reset();
        setIsLogin(true);
      }
    } catch (error) {
      console.error('Auth error:', error);
      setError('Error inesperado. Inténtalo de nuevo.');
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError(null);
    setShowForgotPassword(false);
    signupForm.reset();
    loginForm.reset();
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!newPassword || !confirmPassword) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (newPassword.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    try {
      console.log('🔄 Actualizando contraseña...');
      
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) {
        console.error('❌ Error al actualizar contraseña:', error);
        throw error;
      }

      console.log('✅ Contraseña actualizada exitosamente');

      toast({
        title: 'Contraseña actualizada',
        description: 'Tu contraseña ha sido actualizada exitosamente. Iniciando sesión...',
        duration: 3000,
      });

      // Resetear estados
      setIsResettingPassword(false);
      setNewPassword('');
      setConfirmPassword('');
      setIsLogin(true);
      
      // Limpiar el hash de la URL
      window.history.replaceState({}, document.title, window.location.pathname);

      // Cerrar sesión para forzar login fresco
      await supabase.auth.signOut();
      
      // Pequeño delay para asegurar que el toast se vea
      setTimeout(() => {
        toast({
          title: 'Listo',
          description: 'Ahora puedes iniciar sesión con tu nueva contraseña.',
        });
      }, 1000);
    } catch (error: any) {
      console.error('❌ Error completo:', error);
      setError(error.message || 'Error al actualizar la contraseña. Inténtalo de nuevo.');
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!resetEmail) {
      setError('Por favor ingresa tu correo electrónico');
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(resetEmail)) {
      setError('Por favor ingresa un correo electrónico válido');
      return;
    }

    try {
      console.log('🔄 Enviando correo de recuperación a:', resetEmail);
      
      const redirectUrl = `${window.location.origin}/auth`;
      console.log('🔗 URL de redirección:', redirectUrl);
      
      const { data, error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: redirectUrl,
      });

      if (error) {
        console.error('❌ Error de Supabase:', error);
        throw error;
      }

      console.log('✅ Respuesta de Supabase:', data);

      toast({
        title: 'Correo enviado',
        description: 'Si el correo existe en nuestro sistema, recibirás un enlace de recuperación en breve. Revisa tu bandeja de entrada y spam.',
        duration: 5000,
      });

      setShowForgotPassword(false);
      setResetEmail('');
    } catch (error: any) {
      console.error('❌ Error completo:', error);
      
      let errorMessage = 'Error al enviar el correo de recuperación. ';
      
      if (error.message.includes('Email not confirmed')) {
        errorMessage += 'El correo no ha sido confirmado.';
      } else if (error.message.includes('rate limit')) {
        errorMessage += 'Demasiados intentos. Por favor espera unos minutos.';
      } else if (error.message.includes('Invalid email')) {
        errorMessage += 'Correo electrónico inválido.';
      } else {
        errorMessage += error.message || 'Inténtalo de nuevo más tarde.';
      }
      
      setError(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Theme Toggle and Back Button */}
        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/landing')}
            className="text-muted-foreground hover:text-foreground"
          >
            ← Volver
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="h-8 w-8 p-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Monitor className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Logo and Title */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-12 h-12 md:w-16 md:h-16 bg-primary rounded-2xl flex items-center justify-center">
            <Building2 className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              {systemConfig?.nombre_sistema || 'TecnoServicios'}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">Sistema de Gestión</p>
          </div>
        </div>

        {/* Auth Form */}
        <Card className="border-border">
          <CardHeader className="space-y-1 text-center p-4 sm:p-6">
            <CardTitle className="text-xl md:text-2xl">
              {isResettingPassword
                ? 'Establecer Nueva Contraseña'
                : showForgotPassword 
                  ? 'Recuperar Contraseña' 
                  : isLogin 
                    ? 'Iniciar Sesión' 
                    : 'Crear Cuenta'
              }
            </CardTitle>
            <CardDescription className="text-sm">
              {isResettingPassword
                ? 'Ingresa tu nueva contraseña'
                : showForgotPassword
                  ? 'Ingresa tu correo para recuperar tu contraseña'
                  : isLogin 
                    ? 'Ingresa tus credenciales para acceder' 
                    : 'Completa el formulario para crear tu cuenta'
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            {error && (
              <Alert className="mb-4 border-destructive/50 text-destructive">
                <AlertDescription className="text-xs sm:text-sm">{error}</AlertDescription>
              </Alert>
            )}

            {isResettingPassword ? (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="text-sm">Nueva Contraseña</Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showPassword ? "text" : "password"}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full w-10 px-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm">Confirmar Contraseña</Label>
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? 'Actualizando...' : 'Actualizar Contraseña'}
                </Button>
              </form>
            ) : showForgotPassword ? (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="resetEmail" className="text-sm">Correo electrónico</Label>
                  <Input
                    id="resetEmail"
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="tu@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? 'Enviando...' : 'Enviar correo de recuperación'}
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForgotPassword(false)}
                    className="w-full"
                  >
                    Volver al inicio de sesión
                  </Button>
                </div>
              </form>
            ) : isLogin ? (
              <form onSubmit={loginForm.handleSubmit(handleLoginSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...loginForm.register('email', { 
                      required: 'Email es requerido',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Email inválido'
                      }
                    })}
                    placeholder="tu@email.com"
                  />
                  {loginForm.formState.errors.email && (
                    <p className="text-xs sm:text-sm text-destructive">{loginForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm">Contraseña *</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      {...loginForm.register('password', { 
                        required: 'Contraseña es requerida'
                      })}
                      className="pr-10"
                      placeholder="••••••••"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full w-10 px-0 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-xs sm:text-sm text-destructive">{loginForm.formState.errors.password.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Iniciando...</span>
                      </div>
                    ) : (
                      'Iniciar Sesión'
                    )}
                  </Button>

                  <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-0 text-xs sm:text-sm">
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => setShowForgotPasswordDialog(true)}
                      className="h-auto p-0 text-muted-foreground hover:text-primary"
                    >
                      ¿Olvidaste tu contraseña?
                    </Button>
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => setShowMagicLinkDialog(true)}
                      className="h-auto p-0 text-muted-foreground hover:text-primary"
                    >
                      🔗 Enlace mágico
                    </Button>
                  </div>
                </div>
              </form>
            ) : (
              <form onSubmit={signupForm.handleSubmit(handleSignUpSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nombre" className="text-sm">Nombre *</Label>
                    <Input
                      id="nombre"
                      {...signupForm.register('nombre', { 
                        required: 'Nombre es requerido',
                        validate: validateName,
                        minLength: {
                          value: 2,
                          message: 'El nombre debe tener al menos 2 caracteres'
                        }
                      })}
                      placeholder="Tu nombre"
                    />
                    {signupForm.formState.errors.nombre && (
                      <p className="text-xs sm:text-sm text-destructive">{signupForm.formState.errors.nombre.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apellido" className="text-sm">Apellido *</Label>
                    <Input
                      id="apellido"
                      {...signupForm.register('apellido', { 
                        required: 'Apellido es requerido',
                        validate: validateName,
                        minLength: {
                          value: 2,
                          message: 'El apellido debe tener al menos 2 caracteres'
                        }
                      })}
                      placeholder="Tu apellido"
                    />
                    {signupForm.formState.errors.apellido && (
                      <p className="text-xs sm:text-sm text-destructive">{signupForm.formState.errors.apellido.message}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-sm">Usuario *</Label>
                  <Input
                    id="username"
                    {...signupForm.register('username', { 
                      required: 'Usuario es requerido',
                      minLength: {
                        value: 3,
                        message: 'El usuario debe tener al menos 3 caracteres'
                      }
                    })}
                    placeholder="Nombre de usuario"
                  />
                  {signupForm.formState.errors.username && (
                    <p className="text-xs sm:text-sm text-destructive">{signupForm.formState.errors.username.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email" className="text-sm">Email *</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    {...signupForm.register('email', { 
                      required: 'Email es requerido',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Email inválido'
                      }
                    })}
                    placeholder="tu@email.com"
                  />
                  {signupForm.formState.errors.email && (
                    <p className="text-xs sm:text-sm text-destructive">{signupForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password" className="text-sm">Contraseña *</Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      {...signupForm.register('password', { 
                        required: 'Contraseña es requerida',
                        minLength: {
                          value: 6,
                          message: 'La contraseña debe tener al menos 6 caracteres'
                        }
                      })}
                      className="pr-10"
                      placeholder="••••••••"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full w-10 px-0 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  {signupForm.formState.errors.password && (
                    <p className="text-xs sm:text-sm text-destructive">{signupForm.formState.errors.password.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Creando...</span>
                      </div>
                    ) : (
                      'Crear Cuenta'
                    )}
                  </Button>
                </div>
              </form>
            )}

            {!isResettingPassword && !showForgotPassword && (
              <div className="mt-6 text-center">
                <Button
                  variant="link"
                  onClick={toggleMode}
                  className="text-sm text-muted-foreground hover:text-foreground"
                  disabled={loading}
                >
                  {isLogin 
                    ? '¿No tienes cuenta? Crear una' 
                    : '¿Ya tienes cuenta? Iniciar sesión'
                  }
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <ForgotPasswordDialog 
          open={showForgotPasswordDialog}
          onOpenChange={setShowForgotPasswordDialog}
        />

        <MagicLinkDialog 
          open={showMagicLinkDialog}
          onOpenChange={setShowMagicLinkDialog}
        />
      </div>
    </div>
  );
};

export default Auth;
