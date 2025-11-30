import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useI18n } from '@/contexts/I18nContext';
import { Pencil, Trash2, Settings, Plus, Search } from 'lucide-react';
import { useCreateCategoria, useUpdateCategoria, useDeleteCategoria } from '@/hooks/useInventoryApi';
import { toast } from 'sonner';
import { usePagination } from '@/hooks/usePagination';
import { PaginationControls } from '@/components/common/PaginationControls';

interface CategoryManagementProps {
  categorias: any[];
}

export const CategoryManagement: React.FC<CategoryManagementProps> = ({ categorias }) => {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    categoria_nombre: '',
    categoria_descripcion: '',
  });

  const createCategoria = useCreateCategoria();
  const updateCategoria = useUpdateCategoria();
  const deleteCategoria = useDeleteCategoria();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingCategory) {
        await updateCategoria.mutateAsync({
          id: editingCategory.categoria_id,
          data: formData,
        });
        toast.success(t.inventory.categoryUpdated);
      } else {
        await createCategoria.mutateAsync(formData);
        toast.success(t.inventory.categoryCreated);
      }
      handleClose();
    } catch (error) {
      console.error('Error saving category:', error);
      toast.error(t.common.error);
    }
  };

  const handleEdit = (category: any) => {
    setEditingCategory(category);
    setFormData({
      categoria_nombre: category.categoria_nombre,
      categoria_descripcion: category.categoria_descripcion || '',
    });
  };

  const handleDelete = async (id: number) => {
    if (window.confirm(t.inventory.confirmDeleteCategory)) {
      try {
        await deleteCategoria.mutateAsync(id);
        toast.success(t.inventory.categoryDeleted);
      } catch (error) {
        console.error('Error deleting category:', error);
        toast.error(t.common.error);
      }
    }
  };

  const handleClose = () => {
    setEditingCategory(null);
    setFormData({
      categoria_nombre: '',
      categoria_descripcion: '',
    });
  };

  // Filter categories based on search term
  const filteredCategorias = useMemo(() => {
    if (!searchTerm) return categorias;
    return categorias.filter(categoria =>
      categoria.categoria_nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      categoria.categoria_descripcion?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [categorias, searchTerm]);

  // Pagination for categories
  const pagination = usePagination({ data: filteredCategorias, itemsPerPage: 5 });

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Settings className="mr-2 h-4 w-4" />
          {t.inventory.manageCategories}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t.inventory.manageCategories}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg">
            <h3 className="font-medium">
              {editingCategory ? t.inventory.editCategory : t.inventory.newCategory}
            </h3>
            
            <div>
              <Label htmlFor="categoria_nombre">{t.inventory.categoryName} *</Label>
              <Input
                id="categoria_nombre"
                value={formData.categoria_nombre}
                onChange={(e) => setFormData({ ...formData, categoria_nombre: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="categoria_descripcion">{t.inventory.categoryDescription}</Label>
              <Textarea
                id="categoria_descripcion"
                value={formData.categoria_descripcion}
                onChange={(e) => setFormData({ ...formData, categoria_descripcion: e.target.value })}
                rows={2}
              />
            </div>

            <div className="flex justify-end space-x-2">
              {editingCategory && (
                <Button type="button" variant="outline" onClick={handleClose}>
                  {t.common.cancel}
                </Button>
              )}
              <Button type="submit" disabled={createCategoria.isPending || updateCategoria.isPending}>
                {editingCategory ? t.common.update : t.common.create}
              </Button>
            </div>
          </form>

          {/* Categories List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">{t.inventory.categories}</h3>
              <p className="text-sm text-muted-foreground">
                {filteredCategorias.length} {filteredCategorias.length !== 1 ? t.inventory.categories : t.inventory.category}
              </p>
            </div>
            
            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t.filters.searchByName}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.inventory.categoryName}</TableHead>
                    <TableHead>{t.common.description}</TableHead>
                    <TableHead className="text-right">{t.common.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pagination.currentData.length > 0 ? (
                    pagination.currentData.map((categoria) => (
                      <TableRow key={categoria.categoria_id}>
                        <TableCell className="font-medium">{categoria.categoria_nombre}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {categoria.categoria_descripcion || '-'}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEdit(categoria)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDelete(categoria.categoria_id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                        {searchTerm ? t.inventory.noCategoriesFound : t.inventory.noCategories}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {filteredCategorias.length > 5 && (
              <div className="mt-4">
                <PaginationControls
                  currentPage={pagination.currentPage}
                  totalPages={pagination.totalPages}
                  onPageChange={pagination.goToPage}
                  hasNextPage={pagination.hasNextPage}
                  hasPreviousPage={pagination.hasPreviousPage}
                  startIndex={pagination.startIndex}
                  endIndex={pagination.endIndex}
                  totalItems={pagination.totalItems}
                />
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
