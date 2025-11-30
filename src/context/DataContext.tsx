
import React from 'react';
import { Client, Equipment, Repair, RepairStatus, Technician, RepairWithDetails } from '@/types';
import { mockClients, mockEquipment, mockRepairs, mockTechnicians, getRepairWithDetails } from '@/data/mockData';

interface DataContextType {
  clients: Client[];
  equipment: Equipment[];
  repairs: Repair[];
  technicians: Technician[];
  getClientById: (id: string) => Client | undefined;
  getEquipmentById: (id: string) => Equipment | undefined;
  getRepairById: (id: string) => Repair | undefined;
  getTechnicianById: (id: string) => Technician | undefined;
  getClientEquipment: (clientId: string) => Equipment[];
  getClientRepairs: (clientId: string) => Repair[];
  getRepairWithDetails: (repairId: string) => RepairWithDetails | null;
  addClient: (client: Omit<Client, 'id' | 'createdAt'>) => void;
  addEquipment: (equipment: Omit<Equipment, 'id'>) => void;
  addRepair: (repair: Omit<Repair, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt'>) => void;
  updateRepairStatus: (repairId: string, status: RepairStatus) => void;
  updateRepairDiagnosis: (repairId: string, diagnosis: string) => void;
  assignTechnician: (repairId: string, technicianId: string) => void;
}

const DataContext = React.createContext<DataContextType | undefined>(undefined);

export const useData = (): DataContextType => {
  const context = React.useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clients, setClients] = React.useState<Client[]>(mockClients);
  const [equipment, setEquipment] = React.useState<Equipment[]>(mockEquipment);
  const [repairs, setRepairs] = React.useState<Repair[]>(mockRepairs);
  const [technicians] = React.useState<Technician[]>(mockTechnicians);

  const getClientById = (id: string) => clients.find((client) => client.id === id);
  const getEquipmentById = (id: string) => equipment.find((equip) => equip.id === id);
  const getRepairById = (id: string) => repairs.find((repair) => repair.id === id);
  const getTechnicianById = (id: string) => technicians.find((tech) => tech.id === id);

  const getClientEquipment = (clientId: string) => 
    equipment.filter((equip) => equip.clientId === clientId);

  const getClientRepairs = (clientId: string) => 
    repairs.filter((repair) => repair.clientId === clientId);

  const addClient = (newClient: Omit<Client, 'id' | 'createdAt'>) => {
    const client: Client = {
      ...newClient,
      id: `c${clients.length + 1}`,
      createdAt: new Date(),
    };
    setClients([...clients, client]);
  };

  const addEquipment = (newEquipment: Omit<Equipment, 'id'>) => {
    const newEquip: Equipment = {
      ...newEquipment,
      id: `e${equipment.length + 1}`,
    };
    setEquipment((prev) => [...prev, newEquip]);
  };

  const addRepair = (newRepair: Omit<Repair, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date();
    const repair: Repair = {
      ...newRepair,
      id: `r${repairs.length + 1}`,
      ticketNumber: `TS-${now.getFullYear()}-${String(repairs.length + 1).padStart(3, '0')}`,
      createdAt: now,
      updatedAt: now,
    };
    setRepairs([...repairs, repair]);
  };

  const updateRepairStatus = (repairId: string, status: RepairStatus) => {
    setRepairs(
      repairs.map((repair) =>
        repair.id === repairId
          ? { ...repair, status, updatedAt: new Date() }
          : repair
      )
    );
  };

  const updateRepairDiagnosis = (repairId: string, diagnosis: string) => {
    setRepairs(
      repairs.map((repair) =>
        repair.id === repairId
          ? { ...repair, diagnosis, updatedAt: new Date() }
          : repair
      )
    );
  };

  const assignTechnician = (repairId: string, technicianId: string) => {
    setRepairs(
      repairs.map((repair) =>
        repair.id === repairId
          ? { ...repair, technicianId, updatedAt: new Date() }
          : repair
      )
    );
  };

  return (
    <DataContext.Provider
      value={{
        clients,
        equipment,
        repairs,
        technicians,
        getClientById,
        getEquipmentById,
        getRepairById,
        getTechnicianById,
        getClientEquipment,
        getClientRepairs,
        getRepairWithDetails,
        addClient,
        addEquipment,
        addRepair,
        updateRepairStatus,
        updateRepairDiagnosis,
        assignTechnician,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
