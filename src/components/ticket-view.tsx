
import type { Ticket } from '@/lib/types';
import { format } from 'date-fns';
import { Card, CardContent } from './ui/card';
import { stations } from '@/lib/stations';
import React from 'react';

const StationInfo = ({ direction, stationName }: { direction: 'S' | 'D', stationName: string}) => {
    const station = stations.find(s => s.name === stationName) || { name: stationName, hindiName: stationName, code: stationName};
    return (
        <div className="flex items-start gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 ${direction === 'S' ? 'bg-pink-600' : 'bg-pink-600'}`}>
                {direction}
            </div>
            <div>
                <p className="font-bold font-devanagari text-base leading-tight">{station.hindiName}</p>
                <p className="font-bold text-base -mt-1">{station.name}</p>
            </div>
        </div>
    );
};

const TicketView = React.memo(({ ticket }: { ticket: Ticket }) => {
  const formattedBookingDate = format(new Date(ticket.bookingTime), 'dd/MM/yyyy');
  const formattedBookingTime = format(new Date(ticket.bookingTime), 'dd/MM/yyyy HH:mm:ss');

  const fromStation = stations.find(s => s.name === ticket.fromStation) || { code: 'N/A' };
  const toStation = stations.find(s => s.name === ticket.toStation) || { code: 'N/A' };

  const trainTypeHindiName = (name: string) => {
      switch(name) {
          case 'ORDINARY': return 'साधारण';
          case 'MAIL/EXPRESS': return 'मेल / एक्सप्रेस';
          case 'SUPERFAST': return 'सुपरफास्ट';
          default: return name;
      }
  }
  
  const journeyTypeHindiName = (name: string) => {
      switch(name) {
          case 'JOURNEY': return 'यात्रा';
          case 'RETURN': return 'वापसी';
          case 'PLATFORM': return 'प्लेटफार्म';
          default: return name;
      }
  }

  const generateIrNumber = () => {
    const randomNumbers = Math.floor(10 + Math.random() * 90);
    const randomLetter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    return `${randomNumbers}AAAGM0289C1Z${randomLetter}`;
  }

  const generateSacNumber = () => {
    const randomDigits = Math.floor(Math.random() * 100).toString().padStart(2, '0');
    return `9964${randomDigits}`;
  };
  
  return (
    <Card className="max-w-md mx-auto shadow-2xl border-none overflow-hidden rounded-none">
      <CardContent className="p-0 text-black bg-[#00FFFF]">
        <div className="p-4 space-y-3">
            <h2 className="text-center font-bold text-base">HAPPY JOURNEY</h2>
            <hr className="border-t border-black" />
            
            <div className="flex justify-between items-start text-xs">
                <div className="w-1/3">
                    <p className="font-bold text-xl">₹{ticket.amount.toFixed(2)}/-</p>
                    <p className="font-bold">UTS No: {ticket.utsNumber}</p>
                </div>
                <div className="w-1/3 text-center font-bold">
                    <p className="font-devanagari">{journeyTypeHindiName(ticket.journeyType)}</p>
                    <p className="font-bold -mt-1">{ticket.journeyType}</p>
                </div>
                <div className="w-1/3 text-right">
                    <p className="font-bold">{formattedBookingDate}</p>
                    <p className="font-bold">{Math.floor(100000000 + Math.random() * 900000000)}</p>
                </div>
            </div>

            <hr className="border-t border-black" />

            <div className="space-y-3">
                <StationInfo direction="S" stationName={ticket.fromStation} />
                {ticket.journeyType !== 'PLATFORM' && <StationInfo direction="D" stationName={ticket.toStation} />}
            </div>
            
            <div className="text-xs">
                <p className="font-bold">Adult: {ticket.adults} <span className="ml-4">Child: {ticket.children}</span></p>
            </div>

            {ticket.journeyType !== 'PLATFORM' && (
                <div className="grid grid-cols-2 mt-2 text-sm">
                <div>
                    <p className="text-xs font-bold">CLASS</p>
                    <p className="font-bold font-devanagari text-sm">{ticket.class === 'SECOND' ? 'द्वितीय' : 'प्रथम'}</p>
                    <p className="font-bold text-sm -mt-1">{ticket.class}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs font-bold">TRAIN TYPE</p>
                    <p className="font-bold font-devanagari text-sm">{trainTypeHindiName(ticket.trainType)}</p>
                    <p className="font-bold text-sm -mt-1">{ticket.trainType.replace('MAIL/EXPRESS', 'MAIL/EXP')}</p>
                </div>
                </div>
            )}
            
            <hr className="border-t border-black" />
            <div className="text-xs mt-2 space-y-1 text-left">
                <p className="font-bold">SAC:{generateSacNumber()} IR:{generateIrNumber()}</p>
                <p className="font-bold">
                    {ticket.journeyType === 'PLATFORM' 
                        ? 'Valid for 2 hours from time of issue.'
                        : 'Commence Journey Within 3Hrs or Dep. of First Train'
                    }
                </p>
            </div>
            
            <hr className="border-t border-black" />
            
            <div className="flex justify-between items-end mt-2 text-xs">
                <div>
                    <p className="font-bold text-base">R{Math.floor(100000 + Math.random() * 900000)}</p>
                    <p className="font-bold">Booking Time: {formattedBookingTime}</p>
                </div>
                {ticket.journeyType !== 'PLATFORM' && <p className="font-bold">Distance: {ticket.distance.toFixed(2)} KM</p>}
            </div>
        </div>
      </CardContent>
    </Card>
  );
});

TicketView.displayName = 'TicketView';

export default TicketView;
