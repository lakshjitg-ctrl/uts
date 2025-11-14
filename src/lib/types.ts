export interface Station {
  code: string;
  name: string;
}

export interface Ticket {
  id: string;
  utsNumber: string;
  bookingTime: string;
  fromStation: string;
  toStation: string;
  adults: number;
  children: number;
  class: 'SECOND';
  trainType: 'ORDINARY';
  distance: number;
  amount: number;
}
