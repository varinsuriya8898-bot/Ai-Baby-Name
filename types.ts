export enum Gender {
  BOY = 'ชาย',
  GIRL = 'หญิง',
  NEUTRAL = 'ไม่ระบุ/ใช้ได้ทั้งสองเพศ'
}

export interface FormData {
  fatherName: string;
  motherName: string;
  birthDate: string;
  gender: Gender;
  additionalNotes?: string;
}

export interface GeneratedName {
  nickname: string;
  meaning: string;
  origin: string;
  luckFactor: string;
}

export interface ApiResponse {
  names: GeneratedName[];
  summary: string;
}