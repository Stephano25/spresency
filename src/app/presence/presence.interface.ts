export interface Presence {
  _id?: string;
  participantId: string;
  method: 'fingerprint' | 'face' | 'barcode';
  timestamp?: Date;
}
