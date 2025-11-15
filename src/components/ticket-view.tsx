
import type { Ticket } from '@/lib/types';
import { format } from 'date-fns';
import { Card, CardContent } from './ui/card';
import { stations } from '@/lib/stations';

const StationInfo = ({ direction, hindiName, englishName }: { direction: 'S' | 'D', hindiName: string, englishName: string}) => (
    <div className="flex items-start gap-4">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-4xl flex-shrink-0 ${direction === 'S' ? 'bg-green-500' : 'bg-red-500'}`}>
            {direction}
        </div>
        <div>
            <p className="font-bold font-devanagari text-5xl leading-tight">{hindiName}</p>
            <p className="font-bold text-4xl -mt-1">{englishName.split(' (')[0]}</p>
        </div>
    </div>
);

export default function TicketView({ ticket }: { ticket: Ticket }) {
  const formattedBookingDate = format(new Date(ticket.bookingTime), 'dd/MM/yyyy');
  const formattedBookingTime = format(new Date(ticket.bookingTime), 'dd/MM/yyyy HH:mm:ss');

  const getStationDetails = (stationName: string) => {
    const stationData = stations.find(s => s.name === stationName);
    return stationData || { code: 'N/A', name: stationName, hindiName: stationName };
  }

  const fromStationDetails = getStationDetails(ticket.fromStation);
  const toStationDetails = getStationDetails(ticket.toStation);
  
  const trainTypeHindiName = (name: string) => {
      switch(name) {
          case 'ORDINARY': return 'साधारण';
          case 'MAIL/EXPRESS': return 'मेल / एक्सप्रेस';
          case 'SUPERFAST': return 'सुपरफास्ट';
          default: return name;
      }
  }
  
  return (
    <Card className="max-w-md mx-auto shadow-2xl border-none overflow-hidden rounded-lg">
      <CardContent className="p-0 text-black">
        <div className="bg-[#D9F4FF] p-4 space-y-8 py-24">
            <h2 className="text-center font-bold text-4xl">HAPPY JOURNEY</h2>
            <div className="flex justify-between items-start">
                <div className="w-1/2">
                    <p className="font-bold text-6xl">₹{ticket.amount.toFixed(2)}/-</p>
                    <p className="text-3xl">UTS No: {ticket.utsNumber.replace('UTS', '')}</p>
                </div>
                <div className="w-1/2 text-right">
                    <p className="text-3xl">{formattedBookingDate}</p>
                    <p className="text-3xl">{Math.floor(100000000 + Math.random() * 900000000)}</p>
                </div>
            </div>

            <div className="space-y-6 py-2">
                <StationInfo direction="S" hindiName={fromStationDetails.hindiName} englishName={fromStationDetails.name} />
                <StationInfo direction="D" hindiName={toStationDetails.hindiName} englishName={toStationDetails.name} />
            </div>
            
            <div className="text-3xl">
                <p>Adult: {ticket.adults} <span className="ml-4">Child: {ticket.children}</span></p>
            </div>

            <div className="grid grid-cols-2 mt-2 text-3xl">
              <div>
                  <p className="text-2xl">CLASS</p>
                  <p className="font-bold font-devanagari text-3xl">{ticket.class === 'SECOND' ? 'द्वितीय' : 'प्रथम'}</p>
                  <p className="font-bold text-3xl -mt-1">{ticket.class}</p>
              </div>
               <div className="text-right">
                  <p className="text-2xl">TRAIN TYPE</p>
                  <p className="font-bold font-devanagari text-3xl">{trainTypeHindiName(ticket.trainType)}</p>
                  <p className="font-bold text-3xl -mt-1">{ticket.trainType.replace('MAIL/EXPRESS', 'MAIL/EXP')}</p>
              </div>
            </div>
            
            <div className="text-2xl mt-2 space-y-1">
                <p>SAC:{Math.floor(100000 + Math.random() * 900000)} IR:{Math.random().toString(36).substring(2, 15).toUpperCase()}</p>
                <p>Commence Journey Within 3Hrs or Dep. of First Train</p>
            </div>
            <hr className="border-t-2 border-dashed border-blue-500 my-2" />
            <div className="flex justify-between items-end mt-2">
                <div>
                    <p className="font-bold text-4xl">R{Math.floor(100000 + Math.random() * 900000)}</p>
                    <p className="text-2xl">Booking Time: {formattedBookingTime}</p>
                </div>
                <p className="text-2xl">Distance: {ticket.distance.toFixed(2)} KM</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
