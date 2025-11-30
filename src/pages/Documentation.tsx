import React, { useState, useMemo, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Book, FileText, ChevronRight, Globe, Menu, Search, Home } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeRaw from 'rehype-raw';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

// Importar los archivos markdown organizados por carpeta de idioma
import readmeContentEs from '../../docs/es/README.md?raw';
import readmeContentEn from '../../docs/en/README.md?raw';
import readmeContentFr from '../../docs/fr/README.md?raw';
import readmeContentPt from '../../docs/pt/README.md?raw';

import instalacionContentEs from '../../docs/es/00-instalacion.md?raw';
import instalacionContentEn from '../../docs/en/00-instalacion.md?raw';
import instalacionContentFr from '../../docs/fr/00-instalacion.md?raw';
import instalacionContentPt from '../../docs/pt/00-instalacion.md?raw';

import dashboardContent from '../../docs/es/01-dashboard.md?raw';
import dashboardContentEn from '../../docs/en/01-dashboard.md?raw';
import dashboardContentFr from '../../docs/fr/01-dashboard.md?raw';
import dashboardContentPt from '../../docs/pt/01-dashboard.md?raw';

import clientesContent from '../../docs/es/02-clientes.md?raw';
import clientesContentEn from '../../docs/en/02-clientes.md?raw';
import clientesContentFr from '../../docs/fr/02-clientes.md?raw';
import clientesContentPt from '../../docs/pt/02-clientes.md?raw';

import electrodomesticosContent from '../../docs/es/03-electrodomesticos.md?raw';
import electrodomesticosContentEn from '../../docs/en/03-electrodomesticos.md?raw';
import electrodomesticosContentFr from '../../docs/fr/03-electrodomesticos.md?raw';
import electrodomesticosContentPt from '../../docs/pt/03-electrodomesticos.md?raw';

import ticketsContent from '../../docs/es/04-tickets.md?raw';
import ticketsContentEn from '../../docs/en/04-tickets.md?raw';
import ticketsContentFr from '../../docs/fr/04-tickets.md?raw';
import ticketsContentPt from '../../docs/pt/04-tickets.md?raw';

import reparacionesContent from '../../docs/es/05-reparaciones.md?raw';
import reparacionesContentEn from '../../docs/en/05-reparaciones.md?raw';
import reparacionesContentFr from '../../docs/fr/05-reparaciones.md?raw';
import reparacionesContentPt from '../../docs/pt/05-reparaciones.md?raw';

import entregasContent from '../../docs/es/06-entregas.md?raw';
import entregasContentEn from '../../docs/en/06-entregas.md?raw';
import entregasContentFr from '../../docs/fr/06-entregas.md?raw';
import entregasContentPt from '../../docs/pt/06-entregas.md?raw';

import inventarioContent from '../../docs/es/07-inventario.md?raw';
import inventarioContentEn from '../../docs/en/07-inventario.md?raw';
import inventarioContentFr from '../../docs/fr/07-inventario.md?raw';
import inventarioContentPt from '../../docs/pt/07-inventario.md?raw';

import estadisticasContent from '../../docs/es/08-estadisticas.md?raw';
import estadisticasContentEn from '../../docs/en/08-estadisticas.md?raw';
import estadisticasContentFr from '../../docs/fr/08-estadisticas.md?raw';
import estadisticasContentPt from '../../docs/pt/08-estadisticas.md?raw';

import configuracionContent from '../../docs/es/09-configuracion.md?raw';
import configuracionContentEn from '../../docs/en/09-configuracion.md?raw';
import configuracionContentFr from '../../docs/fr/09-configuracion.md?raw';
import configuracionContentPt from '../../docs/pt/09-configuracion.md?raw';

import auditoriaContent from '../../docs/es/10-auditoria.md?raw';
import auditoriaContentEn from '../../docs/en/10-auditoria.md?raw';
import auditoriaContentFr from '../../docs/fr/10-auditoria.md?raw';
import auditoriaContentPt from '../../docs/pt/10-auditoria.md?raw';

import usuariosContent from '../../docs/es/11-usuarios.md?raw';
import usuariosContentEn from '../../docs/en/11-usuarios.md?raw';
import usuariosContentFr from '../../docs/fr/11-usuarios.md?raw';
import usuariosContentPt from '../../docs/pt/11-usuarios.md?raw';

import offlineContent from '../../docs/es/12-offline.md?raw';
import offlineContentEn from '../../docs/en/12-offline.md?raw';
import offlineContentFr from '../../docs/fr/12-offline.md?raw';
import offlineContentPt from '../../docs/pt/12-offline.md?raw';

interface DocSection {
  id: string;
  title: string;
  content: string;
  icon?: React.ReactNode;
  adminOnly?: boolean;
}

const Documentation = () => {
  const { t } = useI18n();
  const { isAdmin } = useOptimizedPermissions();
  const [selectedDoc, setSelectedDoc] = useState<string>('readme');
  const [docLanguage, setDocLanguage] = useState<'es' | 'en' | 'fr' | 'pt'>('es');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Seleccionar contenido README según idioma
  const getReadmeContent = () => {
    switch (docLanguage) {
      case 'en': return readmeContentEn;
      case 'fr': return readmeContentFr;
      case 'pt': return readmeContentPt;
      default: return readmeContentEs;
    }
  };

  const getDocContent = (docId: string) => {
    const contentMap: Record<string, Record<string, string>> = {
      instalacion: { es: instalacionContentEs, en: instalacionContentEn, fr: instalacionContentFr, pt: instalacionContentPt },
      dashboard: { es: dashboardContent, en: dashboardContentEn, fr: dashboardContentFr, pt: dashboardContentPt },
      clientes: { es: clientesContent, en: clientesContentEn, fr: clientesContentFr, pt: clientesContentPt },
      electrodomesticos: { es: electrodomesticosContent, en: electrodomesticosContentEn, fr: electrodomesticosContentFr, pt: electrodomesticosContentPt },
      tickets: { es: ticketsContent, en: ticketsContentEn, fr: ticketsContentFr, pt: ticketsContentPt },
      reparaciones: { es: reparacionesContent, en: reparacionesContentEn, fr: reparacionesContentFr, pt: reparacionesContentPt },
      entregas: { es: entregasContent, en: entregasContentEn, fr: entregasContentFr, pt: entregasContentPt },
      inventario: { es: inventarioContent, en: inventarioContentEn, fr: inventarioContentFr, pt: inventarioContentPt },
      configuracion: { es: configuracionContent, en: configuracionContentEn, fr: configuracionContentFr, pt: configuracionContentPt },
      estadisticas: { es: estadisticasContent, en: estadisticasContentEn, fr: estadisticasContentFr, pt: estadisticasContentPt },
      auditoria: { es: auditoriaContent, en: auditoriaContentEn, fr: auditoriaContentFr, pt: auditoriaContentPt },
      usuarios: { es: usuariosContent, en: usuariosContentEn, fr: usuariosContentFr, pt: usuariosContentPt },
      offline: { es: offlineContent, en: offlineContentEn, fr: offlineContentFr, pt: offlineContentPt },
    };
    
    return contentMap[docId]?.[docLanguage] || contentMap[docId]?.['es'] || '';
  };

  const docs: DocSection[] = useMemo(() => [
    {
      id: 'readme',
      title: 'Guía General',
      content: getReadmeContent(),
      icon: <Home className="w-4 h-4" />,
    },
    {
      id: 'instalacion',
      title: '0. Instalación',
      content: getDocContent('instalacion'),
      icon: <Book className="w-4 h-4" />,
    },
    {
      id: 'dashboard',
      title: '1. Dashboard',
      content: getDocContent('dashboard'),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'clientes',
      title: '2. Clientes',
      content: getDocContent('clientes'),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'electrodomesticos',
      title: '3. Electrodomésticos',
      content: getDocContent('electrodomesticos'),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'tickets',
      title: '4. Tickets',
      content: getDocContent('tickets'),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'reparaciones',
      title: '5. Reparaciones',
      content: getDocContent('reparaciones'),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'entregas',
      title: '6. Entregas',
      content: getDocContent('entregas'),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'inventario',
      title: '7. Inventario',
      content: getDocContent('inventario'),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'configuracion',
      title: '8. Configuración',
      content: getDocContent('configuracion'),
      icon: <FileText className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: 'estadisticas',
      title: '9. Estadísticas',
      content: getDocContent('estadisticas'),
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'auditoria',
      title: '10. Auditoría',
      content: getDocContent('auditoria'),
      icon: <FileText className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: 'usuarios',
      title: '11. Usuarios',
      content: getDocContent('usuarios'),
      icon: <FileText className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: 'offline',
      title: '12. Modo Offline',
      content: getDocContent('offline'),
      icon: <FileText className="w-4 h-4" />,
    },
  ], [docLanguage]);

  const currentDoc = useMemo(() => 
    docs.find((doc) => doc.id === selectedDoc),
    [selectedDoc, docs]
  );

  const languageLabels: Record<string, string> = {
    es: 'Español',
    en: 'English',
    fr: 'Français',
    pt: 'Português',
  };

  // Filtrar documentos por búsqueda y permisos de admin
  const filteredDocs = useMemo(() => {
    let filtered = docs;
    
    // Filtrar por permisos de admin
    if (!isAdmin) {
      filtered = filtered.filter(doc => !doc.adminOnly);
    }
    
    // Filtrar por búsqueda
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(doc => 
        doc.title.toLowerCase().includes(query) ||
        doc.content.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  }, [docs, searchQuery, isAdmin]);

  const translatedContent = useMemo(() => {
    if (!currentDoc) return '';
    return currentDoc.content;
  }, [currentDoc]);

  // Scroll suave cuando se hace clic en un link interno
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A') {
        const href = target.getAttribute('href');
        if (href?.startsWith('#')) {
          e.preventDefault();
          const id = href.substring(1);
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const SidebarContent = () => (
    <>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Book className="w-5 h-5 text-primary" />
          <h2 className="text-lg md:text-xl font-semibold text-foreground">
            {t.nav.documentation || 'Documentación'}
          </h2>
        </div>
      </div>

      {/* Selector de idioma de documentación */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Idioma del contenido</span>
        </div>
        <div className="grid grid-cols-2 gap-1">
          {Object.entries(languageLabels).map(([code, label]) => (
            <Button
              key={code}
              variant={docLanguage === code ? 'default' : 'outline'}
              size="sm"
              className="text-xs"
              onClick={() => setDocLanguage(code as any)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Buscador de documentación */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar en documentación..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 text-sm"
          />
        </div>
      </div>

      <div className="h-px bg-border mb-4" />

      <ScrollArea className="flex-1 -mx-2">
        <div className="space-y-1 px-2">
          {filteredDocs.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No se encontraron resultados
            </div>
          ) : (
            filteredDocs.map((doc) => (
              <Button
                key={doc.id}
                variant={selectedDoc === doc.id ? 'secondary' : 'ghost'}
                className="w-full justify-start text-sm transition-colors"
                onClick={() => {
                  setSelectedDoc(doc.id);
                  setSidebarOpen(false);
                }}
              >
                {doc.icon}
                <span className="ml-2 flex-1 text-left truncate">{doc.title}</span>
                {selectedDoc === doc.id && <ChevronRight className="w-4 h-4 flex-shrink-0" />}
              </Button>
            ))
          )}
        </div>
      </ScrollArea>
    </>
  );

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col md:flex-row gap-4 p-4">
      {/* Sidebar Desktop */}
      <Card className="hidden md:flex w-72 lg:w-80 flex-shrink-0 p-4 flex-col">
        <SidebarContent />
      </Card>

      {/* Sidebar Mobile con Sheet */}
      <div className="md:hidden">
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="mb-2">
              <Menu className="w-4 h-4 mr-2" />
              Menú
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] p-4">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Contenido del documento */}
      <Card className="flex-1 min-w-0 flex flex-col overflow-hidden">
        {/* Breadcrumb */}
        <div className="px-4 md:px-6 pt-4 pb-2 border-b border-border">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink 
                  className="cursor-pointer hover:text-primary transition-colors"
                  onClick={() => setSelectedDoc('readme')}
                >
                  Inicio
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="font-medium">
                  {currentDoc?.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <ScrollArea className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="prose prose-sm md:prose-base lg:prose-lg max-w-none dark:prose-invert">
            {currentDoc && (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeSlug, rehypeRaw]}
                components={{
                  h1: ({ node, ...props }) => (
                    <h1 
                      className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mt-8 mb-4 pb-3 border-b-2 border-primary/20 scroll-mt-20" 
                      {...props} 
                    />
                  ),
                  h2: ({ node, ...props }) => (
                    <h2 
                      className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground mt-8 mb-4 scroll-mt-20 flex items-center gap-2 before:content-['#'] before:text-primary/60" 
                      {...props} 
                    />
                  ),
                  h3: ({ node, ...props }) => (
                    <h3 
                      className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground mt-6 mb-3 scroll-mt-20" 
                      {...props} 
                    />
                  ),
                  h4: ({ node, ...props }) => (
                    <h4 
                      className="text-base md:text-lg lg:text-xl font-medium text-foreground mt-4 mb-2 scroll-mt-20" 
                      {...props} 
                    />
                  ),
                  p: ({ node, ...props }) => (
                    <p className="text-sm md:text-base lg:text-lg text-foreground/90 mb-4 leading-relaxed" {...props} />
                  ),
                  ul: ({ node, ...props }) => (
                    <ul className="list-disc list-outside text-foreground mb-3 md:mb-4 space-y-1 md:space-y-2 pl-5 md:pl-6" {...props} />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol className="list-decimal list-outside text-foreground mb-3 md:mb-4 space-y-1 md:space-y-2 pl-5 md:pl-6" {...props} />
                  ),
                  li: ({ node, ...props }) => (
                    <li className="text-sm md:text-base text-foreground" {...props} />
                  ),
                  code: ({ node, inline, ...props }: any) =>
                    inline ? (
                      <code 
                        className="px-2 py-1 rounded-md bg-primary/10 text-primary font-mono text-xs md:text-sm border border-primary/20" 
                        {...props} 
                      />
                    ) : (
                      <code 
                        className="block p-4 rounded-lg bg-muted/50 text-foreground font-mono text-xs md:text-sm overflow-x-auto border border-border" 
                        {...props} 
                      />
                    ),
                  pre: ({ node, ...props }) => (
                    <pre className="mb-6 p-4 rounded-lg bg-muted/50 overflow-x-auto border border-border shadow-sm" {...props} />
                  ),
                  blockquote: ({ node, ...props }) => (
                    <blockquote 
                      className="border-l-4 border-primary pl-4 py-2 italic text-muted-foreground mb-6 bg-muted/30 rounded-r-lg text-sm md:text-base" 
                      {...props} 
                    />
                  ),
                  a: ({ node, href, ...props }) => (
                    <a 
                      href={href}
                      className="text-primary hover:underline break-words" 
                      target={href?.startsWith('http') ? '_blank' : undefined}
                      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                      {...props} 
                    />
                  ),
                  table: ({ node, ...props }) => (
                    <div className="overflow-x-auto mb-3 md:mb-4 -mx-2 md:mx-0">
                      <table className="min-w-full divide-y divide-border text-sm" {...props} />
                    </div>
                  ),
                  thead: ({ node, ...props }) => (
                    <thead className="bg-muted" {...props} />
                  ),
                  tbody: ({ node, ...props }) => (
                    <tbody className="divide-y divide-border" {...props} />
                  ),
                  tr: ({ node, ...props }) => (
                    <tr className="hover:bg-muted/50" {...props} />
                  ),
                  th: ({ node, ...props }) => (
                    <th className="px-3 md:px-4 py-2 text-left text-xs md:text-sm font-semibold text-foreground whitespace-nowrap" {...props} />
                  ),
                  td: ({ node, ...props }) => (
                    <td className="px-3 md:px-4 py-2 text-xs md:text-sm text-foreground" {...props} />
                  ),
                  strong: ({ node, ...props }) => (
                    <strong className="font-semibold text-foreground" {...props} />
                  ),
                  em: ({ node, ...props }) => (
                    <em className="italic text-foreground" {...props} />
                  ),
                  hr: ({ node, ...props }) => (
                    <hr className="my-4 md:my-6 border-border" {...props} />
                  ),
                }}
              >
                {translatedContent}
              </ReactMarkdown>
            )}
          </div>
        </ScrollArea>
      </Card>
    </div>
  );
};

export default Documentation;
