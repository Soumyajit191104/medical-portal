import { MedicalRecord, Hospital } from '../types';

export const mockPatients = [
  {
    vitaId: 'VITA001',
    name: 'John Smith',
    dateOfBirth: 'January 15, 1985',
    gender: 'Male',
    allergies: ['Penicillin', 'Shellfish']
  },
  {
    vitaId: 'VITA002',
    name: 'Sarah Johnson',
    dateOfBirth: 'March 22, 1992',
    gender: 'Female',
    allergies: ['Latex']
  },
  {
    vitaId: 'VITA003',
    name: 'Michael Brown',
    dateOfBirth: 'July 8, 1978',
    gender: 'Male',
    allergies: []
  }
];

export const mockMedicalRecords: MedicalRecord[] = [
  {
    id: '1',
    patientVitaId: 'VITA001',
    type: 'prescription',
    title: 'Hypertension Medication',
    description: 'Lisinopril 10mg daily for blood pressure control. Take with food in the morning.',
    date: '2024-01-15T10:30:00Z',
    uploadedBy: 'Dr. Emily Carter - Metropolitan General Hospital'
  },
  {
    id: '2',
    patientVitaId: 'VITA001',
    type: 'blood_test',
    title: 'Complete Blood Count',
    description: 'Routine CBC showing normal values. WBC: 7.2, RBC: 4.8, Hemoglobin: 14.2 g/dL',
    date: '2024-01-10T09:15:00Z',
    uploadedBy: 'LabCorp Diagnostic Center'
  },
  {
    id: '3',
    patientVitaId: 'VITA001',
    type: 'x_ray',
    title: 'Chest X-Ray',
    description: 'Normal chest X-ray. No signs of pneumonia or other abnormalities.',
    date: '2024-01-05T14:20:00Z',
    uploadedBy: 'City Medical Center Radiology'
  },
  {
    id: '4',
    patientVitaId: 'VITA002',
    type: 'prescription',
    title: 'Birth Control Pills',
    description: 'Oral contraceptive - Ethinyl Estradiol/Norethindrone. Take one tablet daily.',
    date: '2024-01-12T11:45:00Z',
    uploadedBy: 'Dr. Jennifer Lopez - Women\'s Health Clinic'
  },
  {
    id: '5',
    patientVitaId: 'VITA002',
    type: 'ultrasound',
    title: 'Pelvic Ultrasound',
    description: 'Routine pelvic ultrasound showing normal ovaries and uterus. No abnormalities detected.',
    date: '2024-01-08T16:30:00Z',
    uploadedBy: 'Advanced Imaging Solutions'
  },
  {
    id: '6',
    patientVitaId: 'VITA003',
    type: 'mri',
    title: 'Knee MRI',
    description: 'MRI of right knee showing mild cartilage wear consistent with age. No major tears.',
    date: '2024-01-14T13:00:00Z',
    uploadedBy: 'Orthopedic Specialists MRI Center'
  },
  {
    id: '7',
    patientVitaId: 'VITA003',
    type: 'prescription',
    title: 'Anti-inflammatory Medication',
    description: 'Ibuprofen 400mg three times daily for knee pain. Take with food to avoid stomach upset.',
    date: '2024-01-16T10:15:00Z',
    uploadedBy: 'Dr. Robert Anderson - Sports Medicine Clinic'
  }
];

export const mockHospitals: Hospital[] = [
  {
    id: 'hosp_001',
    name: 'Metropolitan General Hospital',
    contact: '+1 (555) 123-4567',
    address: '123 Medical Center Drive, Downtown District',
    doctors: [
      {
        id: 'doc_001',
        name: 'Dr. Emily Carter',
        specialization: 'Cardiology',
        contact: '+1 (555) 123-4571'
      },
      {
        id: 'doc_002',
        name: 'Dr. Michael Thompson',
        specialization: 'Internal Medicine',
        contact: '+1 (555) 123-4572'
      },
      {
        id: 'doc_003',
        name: 'Dr. Sarah Williams',
        specialization: 'Neurology',
        contact: '+1 (555) 123-4573'
      },
      {
        id: 'doc_004',
        name: 'Dr. James Wilson',
        specialization: 'Emergency Medicine',
        contact: '+1 (555) 123-4574'
      }
    ]
  },
  {
    id: 'hosp_002',
    name: 'City Medical Center',
    contact: '+1 (555) 234-5678',
    address: '456 Healthcare Boulevard, Medical District',
    doctors: [
      {
        id: 'doc_005',
        name: 'Dr. Jennifer Lopez',
        specialization: 'Gynecology',
        contact: '+1 (555) 234-5681'
      },
      {
        id: 'doc_006',
        name: 'Dr. Robert Anderson',
        specialization: 'Orthopedics',
        contact: '+1 (555) 234-5682'
      },
      {
        id: 'doc_007',
        name: 'Dr. Lisa Chen',
        specialization: 'Pediatrics',
        contact: '+1 (555) 234-5683'
      },
      {
        id: 'doc_008',
        name: 'Dr. David Martinez',
        specialization: 'Radiology',
        contact: '+1 (555) 234-5684'
      }
    ]
  },
  {
    id: 'hosp_003',
    name: 'Advanced Specialty Hospital',
    contact: '+1 (555) 345-6789',
    address: '789 Specialist Lane, University District',
    doctors: [
      {
        id: 'doc_009',
        name: 'Dr. Amanda Johnson',
        specialization: 'Oncology',
        contact: '+1 (555) 345-6791'
      },
      {
        id: 'doc_010',
        name: 'Dr. Kevin Brown',
        specialization: 'Psychiatry',
        contact: '+1 (555) 345-6792'
      },
      {
        id: 'doc_011',
        name: 'Dr. Rachel Green',
        specialization: 'Dermatology',
        contact: '+1 (555) 345-6793'
      },
      {
        id: 'doc_012',
        name: 'Dr. Mark Davis',
        specialization: 'Gastroenterology',
        contact: '+1 (555) 345-6794'
      }
    ]
  }
];