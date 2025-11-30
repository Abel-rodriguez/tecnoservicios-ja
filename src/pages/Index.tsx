
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, CheckSquare, Users, AlertTriangle, Plus, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/contexts/I18nContext';

const Index = () => {
  const navigate = useNavigate();
  const { t } = useI18n();
  
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{t.dashboard.title}</h1>
          <p className="text-muted-foreground">{t.dashboard.welcome}</p>
        </div>
        <div className="flex space-x-3">
          <Button onClick={() => navigate('/repairs')}>
            <Plus className="mr-2 h-4 w-4" />
            {t.dashboard.newRepair}
          </Button>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            {t.common.filter}
          </Button>
        </div>
      </div>

      {/* Status cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{t.dashboard.pendingRepairs}</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">-</div>
            <p className="text-xs text-muted-foreground">{t.dashboard.inProcess}</p>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{t.dashboard.completedRepairs}</CardTitle>
            <CheckSquare className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">-</div>
            <p className="text-xs text-muted-foreground">{t.dashboard.finished}</p>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{t.dashboard.activeClients}</CardTitle>
            <Users className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">-</div>
            <p className="text-xs text-muted-foreground">{t.dashboard.registered}</p>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{t.dashboard.delayedRepairs}</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">-</div>
            <p className="text-xs text-muted-foreground">{t.dashboard.needsAttention}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main content area */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Recent repairs table */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t.dashboard.recentRepairs}</CardTitle>
              <Button variant="link" onClick={() => navigate('/repairs')}>
                {t.dashboard.viewAll}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <p>{t.dashboard.noRecentRepairs}</p>
                <Button 
                  className="mt-4" 
                  onClick={() => navigate('/repairs')}
                >
                  {t.dashboard.createFirstRepair}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick actions */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.quickActions}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                className="w-full" 
                onClick={() => navigate('/repairs')}
              >
                <Plus className="mr-2 h-4 w-4" />
                {t.dashboard.newServiceOrder}
              </Button>
              <Button 
                className="w-full" 
                variant="secondary"
                onClick={() => navigate('/clients')}
              >
                <Users className="mr-2 h-4 w-4" />
                {t.dashboard.registerClient}
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.dailySummary}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{t.dashboard.ticketsCreatedToday}:</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.dashboard.repairsCompleted}:</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.dashboard.clientsAttended}:</span>
                  <span className="font-medium">0</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
