
import React from 'react';

interface RepairStatusBadgeProps {
  status: 'pending' | 'in_progress' | 'diagnosed' | 'waiting_for_parts' | 'completed' | 'delivered' | 'cancelled' | string;
}

const RepairStatusBadge: React.FC<RepairStatusBadgeProps> = ({ status }) => {
  let bgColor = '';
  let textColor = '';
  let label = '';

  switch(status) {
    case 'pending':
      bgColor = 'bg-yellow-100';
      textColor = 'text-yellow-800';
      label = 'Pendiente';
      break;
    case 'in_progress':
    case 'En Proceso':
      bgColor = 'bg-yellow-100';
      textColor = 'text-yellow-800';
      label = 'En Proceso';
      break;
    case 'diagnosed':
    case 'Diagnóstico':
      bgColor = 'bg-blue-100';
      textColor = 'text-blue-800';
      label = 'Diagnóstico';
      break;
    case 'waiting_for_parts':
      bgColor = 'bg-purple-100';
      textColor = 'text-purple-800';
      label = 'Esperando Repuestos';
      break;
    case 'completed':
    case 'Completada':
      bgColor = 'bg-green-100';
      textColor = 'text-green-800';
      label = 'Completada';
      break;
    case 'delivered':
      bgColor = 'bg-blue-100';
      textColor = 'text-blue-800';
      label = 'Entregada';
      break;
    case 'cancelled':
      bgColor = 'bg-gray-100';
      textColor = 'text-gray-800';
      label = 'Cancelada';
      break;
    case 'Retrasada':
      bgColor = 'bg-red-100';
      textColor = 'text-red-800';
      label = 'Retrasada';
      break;
    case 'Irreparable':
      bgColor = 'bg-red-100';
      textColor = 'text-red-800';
      label = 'Irreparable';
      break;
    case 'Presupuesto Rechazado':
      bgColor = 'bg-orange-100';
      textColor = 'text-orange-800';
      label = 'Presupuesto Rechazado';
      break;
    case 'Repuesto No Disponible':
      bgColor = 'bg-yellow-100';
      textColor = 'text-yellow-800';
      label = 'Repuesto No Disponible';
      break;
    default:
      bgColor = 'bg-gray-100';
      textColor = 'text-gray-800';
      label = status || 'Desconocido';
  }

  return (
    <span className={`px-2 py-1 rounded-md text-xs font-medium ${bgColor} ${textColor}`}>
      {label}
    </span>
  );
};

export default RepairStatusBadge;
