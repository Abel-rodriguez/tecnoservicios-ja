
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Package, RefreshCw } from 'lucide-react';
import { useInventoryData } from '@/hooks/useInventoryApi';
import { ProductFilters } from '@/components/inventory/ProductFilters';
import { ProductCard } from '@/components/inventory/ProductCard';
import { ProductForm } from '@/components/inventory/ProductForm';
import { CategoryManagement } from '@/components/inventory/CategoryManagement';
import { ProductDetailsModal } from '@/components/inventory/ProductDetailsModal';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';
import { MobileInventoryList } from '@/components/mobile/MobileInventoryList';
import { CompactInventoryList } from '@/components/inventory/CompactInventoryList';
import { PaginationControls } from '@/components/common/PaginationControls';
import { ViewModeToggle } from '@/components/common/ViewModeToggle';
import { useToast } from '@/hooks/use-toast';
import { usePaginatedInventario, useInventarioStats } from '@/hooks/usePaginatedInventario';
import { useViewMode } from '@/hooks/useViewMode';
import { useI18n } from '@/contexts/I18nContext';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';

const Inventory = () => {
  const { t } = useI18n();
  const { toast } = useToast();
  const { canEditInventory } = useOptimizedPermissions();
  const isMobile = useIsMobile();
  const { isCompact, toggleViewMode } = useViewMode('inventory-view-mode');
  
  // Use compact view based on user preference only
  const shouldUseCompact = isCompact;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [sortBy, setSortBy] = useState('nombre');

  const [formData, setFormData] = useState({
    producto_nombre: '',
    descripcion: '',
    categoria_id: '',
    precio: '',
    stock_actual: '0',
    stock_minimo: '0',
    ubicacion: '',
    codigo_producto: '',
    lote: ''
  });

  const {
    data: inventoryData,
    isLoading
  } = usePaginatedInventario(searchTerm, selectedCategory, showLowStockOnly, sortBy, currentPage);
  
  const { data: stats } = useInventarioStats();
  
  const productos = React.useMemo(() => {
    if (!inventoryData?.data) return [];
    return inventoryData.data;
  }, [inventoryData]);
  
  const { categorias, createProduct, updateProduct, deleteProduct } = useInventoryData();

  // Use stats from the hook
  const inventoryStats = useMemo(() => {
    if (!stats) return { total: 0, lowStock: 0, outOfStock: 0, totalValue: 0 };
    
    return {
      total: stats.totalProducts || 0,
      lowStock: stats.lowStock || 0,
      outOfStock: stats.outOfStock || 0,
      totalValue: stats.totalValue || 0
    };
  }, [stats]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const productData = {
        ...formData,
        categoria_id: formData.categoria_id ? parseInt(formData.categoria_id) : null,
        precio: parseFloat(formData.precio) || 0,
        stock_actual: parseInt(formData.stock_actual) || 0,
        stock_minimo: parseInt(formData.stock_minimo) || 0
      };

      if (editingProduct) {
        await updateProduct(editingProduct.producto_id, productData);
        toast({
          title: t.inventory.productUpdated,
          description: t.messages.success.updated,
        });
      } else {
        await createProduct(productData);
        toast({
          title: t.inventory.productCreated,
          description: t.messages.success.created,
        });
      }

      handleCancel();
    } catch (error) {
      console.error('Error saving product:', error);
      toast({
        title: t.common.error,
        description: t.messages.error.generic,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setFormData({
      producto_nombre: product.producto_nombre || '',
      descripcion: product.descripcion || '',
      categoria_id: product.categoria_id?.toString() || '',
      precio: product.precio?.toString() || '',
      stock_actual: product.stock_actual?.toString() || '',
      stock_minimo: product.stock_minimo?.toString() || '',
      ubicacion: product.ubicacion || '',
      codigo_producto: product.codigo_producto || '',
      lote: product.lote || ''
    });
    setShowForm(true);
  };

  const handleViewDetails = (product: any) => {
    setSelectedProduct(product);
    setIsDetailsModalOpen(true);
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDeleteProduct = (id: number) => {
    const product = productos?.find(p => p.producto_id === id);
    if (product) {
      setProductToDelete(product);
      setShowDeleteDialog(true);
    }
  };

  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedProduct(null);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    
    try {
      await deleteProduct(productToDelete.producto_id);
      toast({
        title: t.inventory.productDeleted,
        description: t.messages.success.deleted,
      });
      setShowDeleteDialog(false);
      setProductToDelete(null);
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({
        title: t.common.error,
        description: t.messages.error.generic,
        variant: "destructive",
      });
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormData({
      producto_nombre: '',
      descripcion: '',
      categoria_id: '',
      precio: '',
      stock_actual: '0',
      stock_minimo: '0',
      ubicacion: '',
      codigo_producto: '',
      lote: ''
    });
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory(undefined);
    setShowLowStockOnly(false);
  };

  if (isLoading) {
    return (
      <div className="space-y-4 md:space-y-6">
        <div className="h-6 md:h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="grid gap-3 md:gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-64 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <OfflineDataBanner module="Inventario" />

      {/* Header */}
      <div className="flex flex-col space-y-3 md:space-y-0 md:flex-row md:justify-between md:items-start">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-bold">{t.inventory.title}</h1>
          <p className="text-sm md:text-base text-muted-foreground">
            {t.inventory.inventoryDescription}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          {canEditInventory && <CategoryManagement categorias={categorias || []} />}
          <Button 
            onClick={clearFilters} 
            variant="outline"
            size="sm"
            className="w-full sm:w-auto"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            {t.filters.clearFilters}
          </Button>
          {!isMobile && <ViewModeToggle isCompact={isCompact} onToggle={toggleViewMode} />}
          {canEditInventory && (
            <Button onClick={() => setShowForm(true)} size="sm" className="w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              {t.inventory.newProduct}
            </Button>
          )}
        </div>
      </div>

      {/* Statistics Cards - Responsive */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card>
          <CardContent className="p-3 md:p-4">
            <div className="flex flex-col md:flex-row items-start md:items-center md:space-x-2">
              <Package className="h-4 w-4 text-muted-foreground mb-2 md:mb-0" />
              <div>
                <p className="text-xs md:text-sm font-medium">{t.inventory.totalProducts}</p>
                <p className="text-xl md:text-2xl font-bold">{inventoryStats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-3 md:p-4">
            <div className="flex flex-col md:flex-row items-start md:items-center md:space-x-2">
              <Package className="h-4 w-4 text-amber-500 mb-2 md:mb-0" />
              <div>
                <p className="text-xs md:text-sm font-medium">{t.inventory.lowStock}</p>
                <p className="text-xl md:text-2xl font-bold text-amber-600">{inventoryStats.lowStock}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-3 md:p-4">
            <div className="flex flex-col md:flex-row items-start md:items-center md:space-x-2">
              <Package className="h-4 w-4 text-red-500 mb-2 md:mb-0" />
              <div>
                <p className="text-xs md:text-sm font-medium">{t.inventory.outOfStock}</p>
                <p className="text-xl md:text-2xl font-bold text-red-600">{inventoryStats.outOfStock}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-3 md:p-4">
            <div>
              <p className="text-xs md:text-sm font-medium">{t.inventory.totalValue}</p>
              <p className="text-xl md:text-2xl font-bold text-green-600">
                ${inventoryStats.totalValue.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form Modal */}
      <Dialog open={showForm} onOpenChange={(open) => !open && handleCancel()}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? t.inventory.editProduct : t.inventory.newProduct}
            </DialogTitle>
          </DialogHeader>
          <ProductForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            categorias={categorias || []}
            isSubmitting={isSubmitting}
            editingProduct={editingProduct}
          />
        </DialogContent>
      </Dialog>

      {/* Filters */}
      <ProductFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categorias={categorias || []}
        showLowStockOnly={showLowStockOnly}
        setShowLowStockOnly={setShowLowStockOnly}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Products */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base md:text-lg">{t.inventory.products}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {productos.length} {productos.length !== 1 ? t.inventory.productsFound : t.inventory.productFound}
              </p>
            </div>
            <Package className="h-5 w-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent className="pb-2">
          {productos.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">{t.inventory.noProductsFound}</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || selectedCategory || showLowStockOnly 
                  ? t.inventory.adjustSearchFilters
                  : t.inventory.startAddingProducts}
              </p>
              {(searchTerm || selectedCategory || showLowStockOnly) && (
                <Button onClick={clearFilters} variant="outline">
                  {t.filters.clearFilters}
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {isMobile ? (
                <MobileInventoryList
                  products={productos}
                  onViewProduct={handleViewDetails}
                  onEditProduct={handleEditProduct}
                  onDeleteProduct={handleDeleteProduct}
                  isLoading={isLoading}
                />
              ) : shouldUseCompact ? (
                <CompactInventoryList
                  products={productos}
                  onView={handleViewDetails}
                  onEdit={handleEditProduct}
                  onDelete={handleDeleteProduct}
                  canEdit={canEditInventory}
                />
              ) : (
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {productos.map((producto) => (
                    <ProductCard
                      key={producto.producto_id}
                      producto={producto}
                      onEdit={handleEditProduct}
                      onDelete={handleDeleteProduct}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
      
      {!isLoading && productos.length > 0 && inventoryData && inventoryData.totalPages > 1 && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={inventoryData.totalPages}
          onPageChange={setCurrentPage}
          hasNextPage={currentPage < inventoryData.totalPages}
          hasPreviousPage={currentPage > 1}
          startIndex={(currentPage - 1) * 12 + 1}
          endIndex={Math.min(currentPage * 12, inventoryData.count)}
          totalItems={inventoryData.count}
        />
      )}

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={confirmDelete}
        title={t.inventory.confirmDeleteProduct}
        description={t.inventory.confirmDeleteProductDescription || "Esta acción eliminará permanentemente el producto del inventario. Esta acción NO se puede deshacer."}
        itemName={productToDelete?.producto_nombre}
        isLoading={false}
      />
    </div>
  );
};

export default Inventory;
