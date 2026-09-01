import { Claim, SurveyorProfile } from '../types';

export const defaultSurveyorProfile: SurveyorProfile = {
  id: '',
  name: '',
  licenseNumber: '',
  licenseCategory: 'Senior Chartered Loss Adjuster (Motor & Property)',
  firmName: '',
  email: '',
  phone: '',
  address: '',
  sealText: '',
  currency: 'AED',
  taxRateDefault: 5,
  taxEnabledDefault: true,
  taxNameDefault: 'VAT',
};

export const initialMockClaims: Claim[] = [];
export const SEED_CLAIMS: Claim[] = [];
