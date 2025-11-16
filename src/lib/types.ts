export interface Station {
  code: string;
  name: string;
  hindiName: string;
  lat: number;
  lon: number;
}

export interface Ticket {
  id: string;
  utsNumber: string;
  bookingTime: string;
  fromStation: string;
  toStation: string;
  adults: number;
  children: number;
  class: 'SECOND' | 'FIRST';
  trainType: 'ORDINARY' | 'MAIL/EXPRESS' | 'SUPERFAST';
  journeyType: 'JOURNEY' | 'RETURN' | 'PLATFORM';
  distance: number;
  amount: number;
}
