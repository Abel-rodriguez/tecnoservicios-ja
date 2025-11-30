
import { Client, Equipment, Repair, Technician } from "@/types";

export const mockClients: Client[] = [
  {
    id: "c1",
    name: "Juan Pérez",
    email: "juan.perez@example.com",
    phone: "555-1234",
    address: "Calle Principal 123",
    createdAt: new Date("2023-01-15"),
  },
  {
    id: "c2",
    name: "María García",
    email: "maria.garcia@example.com",
    phone: "555-5678",
    address: "Avenida Central 456",
    createdAt: new Date("2023-02-20"),
  },
  {
    id: "c3",
    name: "Carlos Rodríguez",
    email: "carlos.rodriguez@example.com",
    phone: "555-9012",
    createdAt: new Date("2023-03-10"),
  },
  {
    id: "c4",
    name: "Ana Martínez",
    email: "ana.martinez@example.com",
    phone: "555-3456",
    address: "Plaza Mayor 789",
    createdAt: new Date("2023-04-05"),
  },
];

export const mockTechnicians: Technician[] = [
  {
    id: "t1",
    name: "Roberto Gómez",
    speciality: "Computadoras",
    email: "roberto.gomez@tecnoservicios.com",
    phone: "555-7890",
  },
  {
    id: "t2",
    name: "Laura Díaz",
    speciality: "Celulares",
    email: "laura.diaz@tecnoservicios.com",
    phone: "555-4321",
  },
  {
    id: "t3",
    name: "Miguel Ángel",
    speciality: "Electrodomésticos",
    email: "miguel.angel@tecnoservicios.com",
    phone: "555-8765",
  },
];

export const mockEquipment: Equipment[] = [
  {
    id: "e1",
    name: "Laptop",
    brand: "HP",
    model: "Pavilion 15",
    serialNumber: "HP123456",
    clientId: "c1",
  },
  {
    id: "e2",
    name: "Smartphone",
    brand: "Samsung",
    model: "Galaxy S21",
    serialNumber: "SM-G991U",
    clientId: "c2",
  },
  {
    id: "e3",
    name: "Tablet",
    brand: "Apple",
    model: "iPad Pro",
    serialNumber: "IPAD987654",
    clientId: "c1",
  },
  {
    id: "e4",
    name: "Smart TV",
    brand: "LG",
    model: "OLED55C1",
    serialNumber: "LG567890",
    clientId: "c3",
  },
  {
    id: "e5",
    name: "Impresora",
    brand: "Epson",
    model: "EcoTank L3150",
    serialNumber: "EP-L3150-XYZ",
    clientId: "c4",
  },
];

export const mockRepairs: Repair[] = [
  {
    id: "r1",
    ticketNumber: "TS-2023-001",
    equipmentId: "e1",
    clientId: "c1",
    description: "No enciende, posible problema de batería",
    diagnosis: "Batería dañada, necesita reemplazo",
    status: "diagnosed",
    technicianId: "t1",
    estimatedCompletionDate: new Date("2023-05-10"),
    createdAt: new Date("2023-05-05"),
    updatedAt: new Date("2023-05-06"),
  },
  {
    id: "r2",
    ticketNumber: "TS-2023-002",
    equipmentId: "e2",
    clientId: "c2",
    description: "Pantalla rota",
    diagnosis: "Reemplazo de pantalla necesario",
    status: "waiting_for_parts",
    technicianId: "t2",
    estimatedCompletionDate: new Date("2023-05-15"),
    createdAt: new Date("2023-05-07"),
    updatedAt: new Date("2023-05-08"),
  },
  {
    id: "r3",
    ticketNumber: "TS-2023-003",
    equipmentId: "e3",
    clientId: "c1",
    description: "No carga correctamente",
    status: "pending",
    createdAt: new Date("2023-05-08"),
    updatedAt: new Date("2023-05-08"),
  },
  {
    id: "r4",
    ticketNumber: "TS-2023-004",
    equipmentId: "e4",
    clientId: "c3",
    description: "Sin imagen pero con sonido",
    diagnosis: "Problema en la placa principal",
    status: "in_progress",
    technicianId: "t3",
    estimatedCompletionDate: new Date("2023-05-20"),
    createdAt: new Date("2023-05-06"),
    updatedAt: new Date("2023-05-09"),
  },
  {
    id: "r5",
    ticketNumber: "TS-2023-005",
    equipmentId: "e5",
    clientId: "c4",
    description: "Atasco de papel frecuente",
    diagnosis: "Rodillos desgastados",
    status: "completed",
    technicianId: "t1",
    estimatedCompletionDate: new Date("2023-05-12"),
    createdAt: new Date("2023-05-04"),
    updatedAt: new Date("2023-05-11"),
  },
];

export const getRepairWithDetails = (repairId: string) => {
  const repair = mockRepairs.find((r) => r.id === repairId);
  if (!repair) return null;

  const equipment = mockEquipment.find((e) => e.id === repair.equipmentId);
  const client = mockClients.find((c) => c.id === repair.clientId);
  const technician = repair.technicianId 
    ? mockTechnicians.find((t) => t.id === repair.technicianId)
    : undefined;

  if (!equipment || !client) return null;

  return {
    ...repair,
    equipment,
    client,
    technician,
  };
};
