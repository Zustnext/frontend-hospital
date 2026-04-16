import { z } from 'zod';

export const patientRegistrationSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters'),
  age: z
    .string()
    .min(1, 'Age is required')
    .refine((val) => !isNaN(Number(val)), 'Age must be a number')
    .refine((val) => Number(val) > 0 && Number(val) <= 150, 'Age must be between 1 and 150'),
  gender: z.string().min(1, 'Gender is required'),
  contact: z
    .string()
    .min(10, 'Contact must be at least 10 digits')
    .max(15, 'Contact must not exceed 15 digits')
    .regex(/^[0-9+\-\s]+$/, 'Invalid contact number'),
  address: z
    .string()
    .min(5, 'Address must be at least 5 characters')
    .max(300, 'Address must not exceed 300 characters'),
});

export const vitalsSchema = z.object({
  bloodPressureSystolic: z
    .string()
    .min(1, 'Systolic BP is required')
    .refine((val) => !isNaN(Number(val)), 'Must be a number')
    .refine((val) => Number(val) > 0 && Number(val) < 300, 'Invalid BP value'),
  bloodPressureDiastolic: z
    .string()
    .min(1, 'Diastolic BP is required')
    .refine((val) => !isNaN(Number(val)), 'Must be a number')
    .refine((val) => Number(val) > 0 && Number(val) < 200, 'Invalid BP value'),
  pulse: z
    .string()
    .min(1, 'Pulse is required')
    .refine((val) => !isNaN(Number(val)), 'Must be a number')
    .refine((val) => Number(val) > 0 && Number(val) < 250, 'Invalid pulse value'),
  temperature: z
    .string()
    .min(1, 'Temperature is required')
    .refine((val) => !isNaN(Number(val)), 'Must be a number')
    .refine((val) => Number(val) > 90 && Number(val) < 110, 'Invalid temperature'),
  weight: z
    .string()
    .min(1, 'Weight is required')
    .refine((val) => !isNaN(Number(val)), 'Must be a number')
    .refine((val) => Number(val) > 0 && Number(val) < 500, 'Invalid weight'),
  spo2: z
    .string()
    .min(1, 'SPO2 is required')
    .refine((val) => !isNaN(Number(val)), 'Must be a number')
    .refine((val) => Number(val) > 0 && Number(val) <= 100, 'Invalid SPO2 value'),
});

export const clinicalAssessmentSchema = z.object({
  symptoms: z.string().min(3, 'Please describe symptoms'),
  diagnosis: z.string().min(3, 'Please provide a diagnosis'),
});

export const labResultSchema = z.object({
  findings: z.string().min(3, 'Please enter findings'),
  cost: z
    .string()
    .min(1, 'Cost is required')
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, 'Must be a valid amount'),
});
