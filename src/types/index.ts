
export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  createdAt: Date;
};

export type Equipment = {
  id: string;
  name: string;
  brand: string;
  model: string;
  serialNumber?: string;
  clientId: string;
};

export type RepairStatus = 
  | 'pending' 
  | 'diagnosed'
  | 'in_progress' 
  | 'waiting_for_parts'
  | 'completed'
  | 'delivered'
  | 'cancelled'
  | 'Irreparable'
  | 'Presupuesto Rechazado'
  | 'Repuesto No Disponible';

export type Repair = {
  id: string;
  ticketNumber: string;
  equipmentId: string;
  clientId: string;
  description: string;
  diagnosis?: string;
  status: RepairStatus;
  technicianId?: string;
  estimatedCompletionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type Technician = {
  id: string;
  name: string;
  speciality?: string;
  email: string;
  phone?: string;
};

export type RepairWithDetails = Repair & {
  equipment: Equipment;
  client: Client;
  technician?: Technician;
};
