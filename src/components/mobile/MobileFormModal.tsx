import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useHapticFeedback } from '@/hooks/useMobileGestures';
import { useIsMobile } from '@/hooks/use-mobile';

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'date';
  placeholder?: string;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  value?: string;
  error?: string;
}

interface MobileFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  fields: FormField[];
  onFieldChange: (fieldId: string, value: string) => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
  multiStep?: boolean;
  currentStep?: number;
  totalSteps?: number;
  onNextStep?: () => void;
  onPrevStep?: () => void;
  canGoNext?: boolean;
  children?: React.ReactNode;
}

export const MobileFormModal: React.FC<MobileFormModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  fields,
  onFieldChange,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Guardar',
  multiStep = false,
  currentStep = 1,
  totalSteps = 1,
  onNextStep,
  onPrevStep,
  canGoNext = true,
  children,
}) => {
  const { lightImpact } = useHapticFeedback();
  const isMobile = useIsMobile();

  const handleAction = (action: () => void) => {
    lightImpact();
    action();
  };

  const renderField = (field: FormField) => {
    const baseInputProps = {
      id: field.id,
      value: field.value || '',
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        onFieldChange(field.id, e.target.value),
      placeholder: field.placeholder,
      className: `h-12 w-full max-w-full text-base ${field.error ? 'border-destructive' : ''}`,
      autoComplete: field.type === 'email' ? 'email' : field.type === 'tel' ? 'tel' : 'off',
    };

    switch (field.type) {
      case 'textarea':
        return (
          <Textarea
            {...baseInputProps}
            rows={4}
            className={`min-h-[100px] w-full max-w-full text-base resize-none ${field.error ? 'border-destructive' : ''}`}
          />
        );
      case 'select':
        return (
          <select
            id={field.id}
            value={field.value || ''}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              onFieldChange(field.id, e.target.value)
            }
            className={`h-12 w-full max-w-full px-3 text-base border border-input bg-background rounded-md overflow-hidden text-ellipsis ${field.error ? 'border-destructive' : ''}`}
          >
            <option value="">{field.placeholder || 'Selecciona una opción'}</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      default:
        return <Input {...baseInputProps} type={field.type} />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className={`${isMobile ? 'h-full max-w-full m-0 rounded-none' : 'max-w-md'} p-0`}
      >
        {/* Header */}
        <DialogHeader className="p-4 pb-2 border-b bg-background sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-lg font-semibold truncate">{title}</DialogTitle>
              {subtitle && (
                <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 ml-2"
              onClick={() => handleAction(onClose)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Progress indicator for multi-step */}
          {multiStep && (
            <div className="flex items-center justify-center space-x-2 mt-3">
              {Array.from({ length: totalSteps }).map((_, index) => (
                <div
                  key={index}
                  className={`h-2 flex-1 rounded-full ${
                    index + 1 <= currentStep ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-2">
                {currentStep}/{totalSteps}
              </span>
            </div>
          )}
        </DialogHeader>

        {/* Form Content */}
        <ScrollArea className="flex-1 px-4">
          <div className="space-y-4 py-4">
            {children}
            
            {fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label 
                  htmlFor={field.id} 
                  className="text-sm font-medium flex items-center"
                >
                  {field.label}
                  {field.required && <span className="text-destructive ml-1">*</span>}
                </Label>
                {renderField(field)}
                {field.error && (
                  <p className="text-sm text-destructive">{field.error}</p>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Footer Actions */}
        <div className="p-4 pt-2 border-t bg-background sticky bottom-0">
          {multiStep ? (
            <div className="flex space-x-3">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={() => handleAction(onPrevStep!)}
                  className="flex-1 h-12"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Anterior
                </Button>
              )}
              
              {currentStep < totalSteps ? (
                <Button
                  onClick={() => handleAction(onNextStep!)}
                  disabled={!canGoNext}
                  className="flex-1 h-12"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={() => handleAction(onSubmit)}
                  disabled={isSubmitting}
                  className="flex-1 h-12"
                >
                  {isSubmitting ? 'Guardando...' : submitLabel}
                </Button>
              )}
            </div>
          ) : (
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => handleAction(onClose)}
                className="flex-1 h-12"
                disabled={isSubmitting}
              >
                Cancelar
              </Button>
              <Button
                onClick={() => handleAction(onSubmit)}
                disabled={isSubmitting}
                className="flex-1 h-12"
              >
                {isSubmitting ? 'Guardando...' : submitLabel}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};