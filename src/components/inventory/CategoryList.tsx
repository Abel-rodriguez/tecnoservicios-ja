
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface CategoryListProps {
  categorias: any[];
  productos: any[];
}

export const CategoryList: React.FC<CategoryListProps> = ({ categorias, productos }) => {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.inventory.categories}</CardTitle>
        <CardDescription>
          {t.inventory.categoriesDescription}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categorias.map((categoria, index) => (
            <Card 
              key={categoria.categoria_id}
              className="card-stagger"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-lg">{categoria.categoria_nombre}</CardTitle>
                {categoria.categoria_descripcion && (
                  <CardDescription>{categoria.categoria_descripcion}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Package className="h-4 w-4 mr-2" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {productos.filter(p => p.categoria_id === categoria.categoria_id).length} {t.inventory.products.toLowerCase()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
