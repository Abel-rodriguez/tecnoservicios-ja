
import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Calendar, Shield, Save, Edit3, KeyRound } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useI18n } from '@/contexts/I18nContext';
import ChangePasswordDialog from './ChangePasswordDialog';

const UserProfile: React.FC = () => {
  const { userProfile, refreshProfile } = useAuth();
  const { toast } = useToast();
  const { t } = useI18n();
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [openChangePassword, setOpenChangePassword] = useState(false);
  const [editData, setEditData] = useState({
    nombre: userProfile?.nombre || '',
    apellido: userProfile?.apellido || '',
    email: userProfile?.email || '',
    username: userProfile?.username || '',
  });

  const getInitials = (name: string, apellido: string) => {
    return `${name.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
  };

  const getRoleBadgeColor = (rol: string) => {
    switch (rol) {
      case 'admin':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'tecnico':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'recepcion':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRoleDisplayName = (rol: string) => {
    switch (rol) {
      case 'admin':
        return t.settings.profile.roles.admin;
      case 'tecnico':
        return t.settings.profile.roles.technician;
      case 'recepcion':
        return t.settings.profile.roles.reception;
      default:
        return rol;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdateProfile = async () => {
    if (!userProfile) return;
    
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          nombre: editData.nombre,
          apellido: editData.apellido,
          email: editData.email,
          username: editData.username
        })
        .eq('id', userProfile.id);

      if (error) {
        throw error;
      }

      // Actualizar el perfil del usuario en el contexto
      await refreshProfile();
      
      setIsEditing(false);
      toast({
        title: t.settings.profile.profileUpdated,
        description: t.settings.profile.changesSavedSuccessfully,
      });
    } catch (error: any) {
      console.error('Error updating profile:', error);
      toast({
        title: t.common.error,
        description: error.message || t.settings.profile.couldNotUpdateProfile,
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancelEdit = () => {
    setEditData({
      nombre: userProfile?.nombre || '',
      apellido: userProfile?.apellido || '',
      email: userProfile?.email || '',
      username: userProfile?.username || '',
    });
    setIsEditing(false);
  };

  if (!userProfile) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground">{t.settings.profile.loadingProfileInfo}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Overview Card */}
      <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 hover:shadow-lg transition-all duration-300">
        <CardHeader className="border-b border-primary/10 bg-gradient-to-r from-primary/10 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl md:text-2xl">{t.settings.profile.profileInformation}</CardTitle>
                <CardDescription className="text-sm mt-1">
                  {t.settings.profile.basicAccountInfo}
                </CardDescription>
              </div>
            </div>
            {!isEditing && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Edit3 className="w-4 h-4" />
                <span>{t.common.edit}</span>
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row md:items-start md:space-x-6 space-y-4 md:space-y-0">
            {/* Avatar Section */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <Avatar className="w-24 h-24 md:w-28 md:h-28 border-4 border-primary/20 shadow-lg">
                  <AvatarImage src="" alt={`${userProfile.nombre} ${userProfile.apellido}`} />
                  <AvatarFallback className="text-xl md:text-2xl font-bold bg-gradient-to-br from-primary to-primary/60">
                    {getInitials(userProfile.nombre, userProfile.apellido)}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 p-2 rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-md">
                  <Shield className="w-4 h-4 text-primary-foreground" />
                </div>
              </div>
              <Badge 
                variant="outline" 
                className={`text-xs px-3 py-1.5 font-medium ${getRoleBadgeColor(userProfile.rol)} hover:scale-105 transition-transform`}
              >
                {getRoleDisplayName(userProfile.rol)}
              </Badge>
            </div>

            {/* Profile Information */}
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre" className="text-sm font-medium">{t.settings.profile.firstName}</Label>
                  <Input
                    id="nombre"
                    name="nombre"
                    value={isEditing ? editData.nombre : userProfile.nombre}
                    onChange={handleInputChange}
                    readOnly={!isEditing}
                    className={!isEditing ? "bg-muted" : ""}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="apellido" className="text-sm font-medium">{t.settings.profile.lastName}</Label>
                  <Input
                    id="apellido"
                    name="apellido"
                    value={isEditing ? editData.apellido : userProfile.apellido}
                    onChange={handleInputChange}
                    readOnly={!isEditing}
                    className={!isEditing ? "bg-muted" : ""}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium flex items-center">
                  <Mail className="w-4 h-4 mr-1" />
                  {t.common.email}
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={isEditing ? editData.email : userProfile.email}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                  className={!isEditing ? "bg-muted" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium">{t.settings.profile.username}</Label>
                <Input
                  id="username"
                  name="username"
                  value={isEditing ? editData.username : userProfile.username}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                  className={!isEditing ? "bg-muted" : ""}
                />
              </div>

              {userProfile.fecha_creacion && (
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {t.settings.profile.memberSince}: {new Date(userProfile.fecha_creacion).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              )}

              {/* Action Buttons */}
              {isEditing && (
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-4">
                  <Button
                    onClick={handleUpdateProfile}
                    disabled={isUpdating}
                    className="flex items-center space-x-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                  >
                    <Save className="w-4 h-4" />
                    <span>{isUpdating ? t.settings.profile.saving : t.settings.profile.saveChanges}</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleCancelEdit}
                    disabled={isUpdating}
                    className="hover:bg-destructive hover:text-destructive-foreground"
                  >
                    {t.common.cancel}
                  </Button>
                </div>
              )}

              {/* Change Password Button */}
              {!isEditing && (
                <div className="pt-4 border-t mt-4 border-primary/10">
                  <Button
                    onClick={() => setOpenChangePassword(true)}
                    variant="outline"
                    className="flex items-center space-x-2 hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>{t.settings.security.changePassword}</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Card */}
      <Card className="border-primary/20 bg-gradient-to-br from-card to-muted/20 hover:shadow-md transition-all">
        <CardHeader>
          <CardTitle className="text-lg md:text-xl flex items-center gap-2">
            <div className={`p-2 rounded-full ${userProfile.activo ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
              <div className={`w-2 h-2 rounded-full ${userProfile.activo ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            </div>
            {t.settings.profile.accountStatus}
          </CardTitle>
          <CardDescription className="text-sm">
            {t.settings.profile.currentAccountStatusInfo}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 p-4 rounded-lg bg-muted/50">
            <div className="flex items-center space-x-3">
              <Badge variant={userProfile.activo ? "default" : "destructive"} className="px-3 py-1">
                {t.common.status}: {userProfile.activo ? t.common.active : t.common.inactive}
              </Badge>
            </div>
            
            <div className="text-sm text-muted-foreground font-mono">
              ID: {userProfile.usuario_id}
            </div>
          </div>
        </CardContent>
      </Card>

      <ChangePasswordDialog
        open={openChangePassword}
        onOpenChange={setOpenChangePassword}
      />
    </div>
  );
};

export default UserProfile;
