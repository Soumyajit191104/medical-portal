export type UserRole = 'patient' | 'doctor' | 'hospital' | 'diagnostic';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email?: string;
  vitaId?: string;
  registrationNumber?: string;
  affiliationNumber?: string;
}

export interface MedicalRecord {
  id: string;
  patientVitaId: string;
  type: 'prescription' | 'blood_test' | 'mri' | 'x_ray' | 'ultrasound' | 'ct_scan' | 'other';
  title: string;
  description: string;
  date: string;
  uploadedBy: string;
  fileUrl?: string;
}

export interface Hospital {
  id: string;
  name: string;
  contact: string;
  address: string;
  doctors: Doctor[];
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  contact: string;
}