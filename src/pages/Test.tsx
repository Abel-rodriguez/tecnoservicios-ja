import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Database, Trash2, Users, PackagePlus, AlertCircle } from 'lucide-react';

const Test = () => {
  const [isCleaningDb, setIsCleaningDb] = useState(false);
  const [isCreatingUsers, setIsCreatingUsers] = useState(false);
  const [isInsertingData, setIsInsertingData] = useState(false);
  const [dataSize, setDataSize] = useState<string>('25');
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');

  const handleCleanDatabase = async () => {
    if (!confirm('¿Estás seguro de que quieres limpiar toda la base de datos? Esta acción no se puede deshacer.')) {
      return;
    }

    setIsCleaningDb(true);
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.error('Error obteniendo sesión:', sessionError);
        toast.error(`Error de sesión: ${sessionError.message}`);
        setIsCleaningDb(false);
        return;
      }
      
      if (!session?.access_token) {
        console.error('No hay sesión activa');
        toast.error('No hay sesión activa. Por favor, inicia sesión nuevamente.');
        setIsCleaningDb(false);
        return;
      }
      
      const { data, error } = await supabase.functions.invoke('test-clean-db', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (error) throw error;

      toast.success('Base de datos limpiada exitosamente');
      console.log('Database cleaned:', data);
    } catch (error: any) {
      console.error('Error cleaning database:', error);
      toast.error(`Error al limpiar la base de datos: ${error.message}`);
    } finally {
      setIsCleaningDb(false);
    }
  };

  const handleCreateTestUsers = async () => {
    setIsCreatingUsers(true);
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.error('Error obteniendo sesión:', sessionError);
        toast.error(`Error de sesión: ${sessionError.message}`);
        setIsCreatingUsers(false);
        return;
      }
      
      if (!session?.access_token) {
        console.error('No hay sesión activa');
        toast.error('No hay sesión activa. Por favor, inicia sesión nuevamente.');
        setIsCreatingUsers(false);
        return;
      }
      
      const { data, error } = await supabase.functions.invoke('test-create-users', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (error) throw error;

      toast.success('Usuarios de prueba creados exitosamente');
      console.log('Test users created:', data);
    } catch (error: any) {
      console.error('Error creating test users:', error);
      toast.error(`Error al crear usuarios de prueba: ${error.message}`);
    } finally {
      setIsCreatingUsers(false);
    }
  };

  const handleInsertTestData = async () => {
    if (!dataSize) {
      toast.error('Por favor selecciona la cantidad de datos a insertar');
      return;
    }

    setIsInsertingData(true);
    setProgress(0);
    setProgressMessage('Iniciando inserción de datos...');

    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.error('Error obteniendo sesión:', sessionError);
        toast.error(`Error de sesión: ${sessionError.message}`);
        setIsInsertingData(false);
        return;
      }
      
      if (!session?.access_token) {
        console.error('No hay sesión activa');
        toast.error('No hay sesión activa. Por favor, inicia sesión nuevamente.');
        setIsInsertingData(false);
        return;
      }
      
      const size = parseInt(dataSize);
      const batchSize = size <= 50 ? 10 : size <= 100 ? 20 : 50;
      const totalBatches = Math.ceil(size / batchSize);

      for (let i = 0; i < totalBatches; i++) {
        const currentBatchSize = Math.min(batchSize, size - (i * batchSize));
        
        setProgressMessage(`Insertando lote ${i + 1} de ${totalBatches} (${currentBatchSize} registros)...`);

        const { data, error } = await supabase.functions.invoke('test-insert-data', {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
          body: {
            count: currentBatchSize,
            batchNumber: i + 1,
            totalBatches: totalBatches
          }
        });

        if (error) throw error;

        const progressValue = ((i + 1) / totalBatches) * 100;
        setProgress(progressValue);

        console.log(`Batch ${i + 1} completed:`, data);

        // Pequeña pausa entre lotes para no sobrecargar
        if (i < totalBatches - 1) {
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }

      setProgressMessage('¡Datos insertados exitosamente!');
      toast.success(`${size} registros de prueba insertados correctamente`);
    } catch (error: any) {
      console.error('Error inserting test data:', error);
      toast.error(`Error al insertar datos de prueba: ${error.message}`);
      setProgressMessage('Error en la inserción');
    } finally {
      setTimeout(() => {
        setIsInsertingData(false);
        setProgress(0);
        setProgressMessage('');
      }, 2000);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Database className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Módulo de Pruebas</h1>
          <p className="text-muted-foreground">Herramientas para gestionar datos de prueba del sistema</p>
        </div>
      </div>

      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>Advertencia:</strong> Este módulo está diseñado solo para entornos de desarrollo y prueba. 
          Las operaciones aquí pueden eliminar datos permanentemente.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Limpiar Base de Datos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="h-5 w-5" />
              Limpiar Base de Datos
            </CardTitle>
            <CardDescription>
              Elimina todos los datos de prueba excepto configuraciones constantes (estados, idiomas, colores, etc.)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleCleanDatabase}
              disabled={isCleaningDb}
              variant="destructive"
              className="w-full"
            >
              {isCleaningDb ? 'Limpiando...' : 'Limpiar Base de Datos'}
            </Button>
          </CardContent>
        </Card>

        {/* Crear Usuarios de Prueba */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Crear Usuarios de Prueba
            </CardTitle>
            <CardDescription>
              Crea 3 usuarios: Admin, Técnico y Recepcionista con sus respectivos permisos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleCreateTestUsers}
              disabled={isCreatingUsers}
              className="w-full"
            >
              {isCreatingUsers ? 'Creando...' : 'Crear Usuarios'}
            </Button>
          </CardContent>
        </Card>

        {/* Insertar Datos de Prueba */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PackagePlus className="h-5 w-5" />
              Insertar Datos de Prueba
            </CardTitle>
            <CardDescription>
              Genera datos completos (clientes, electrodomésticos, tickets, reparaciones y entregas) 
              asociados a los usuarios de prueba
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Cantidad de Registros</label>
              <Select value={dataSize} onValueChange={setDataSize} disabled={isInsertingData}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona la cantidad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="25">25 registros</SelectItem>
                  <SelectItem value="50">50 registros</SelectItem>
                  <SelectItem value="100">100 registros</SelectItem>
                  <SelectItem value="325">325 registros</SelectItem>
                  <SelectItem value="500">500 registros</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {isInsertingData && (
              <div className="space-y-2">
                <Progress value={progress} className="w-full" />
                <p className="text-sm text-muted-foreground text-center">{progressMessage}</p>
              </div>
            )}

            <Button
              onClick={handleInsertTestData}
              disabled={isInsertingData || !dataSize}
              className="w-full"
            >
              {isInsertingData ? 'Insertando Datos...' : 'Insertar Datos'}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información de los Datos Generados</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
            <li>Clientes con información completa (nombre, cédula, teléfonos)</li>
            <li>Electrodomésticos variados asociados a clientes</li>
            <li>Tickets con múltiples electrodomésticos (1-3 por ticket)</li>
            <li>Reparaciones en diferentes estados (pendiente, en proceso, finalizado)</li>
            <li>Entregas completas y parciales según el estado de reparación</li>
            <li>Datos de auditoría (creado_por) asignados correctamente según roles</li>
            <li>Fechas realistas distribuidas en los últimos 30 días</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default Test;
