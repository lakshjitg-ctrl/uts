
import type { Ticket } from '@/lib/types';
import { format } from 'date-fns';
import { Card, CardContent } from './ui/card';

const StationInfo = ({ direction, hindiName, englishName }: { direction: 'S' | 'D', hindiName: string, englishName: string}) => (
    <div className="flex items-start gap-2">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-2xl ${direction === 'S' ? 'bg-green-500' : 'bg-red-500'}`}>
            {direction}
        </div>
        <div>
            <p className="font-bold font-devanagari text-4xl leading-tight">{hindiName}</p>
            <p className="font-bold text-3xl -mt-1">{englishName}</p>
        </div>
    </div>
);

export default function TicketView({ ticket }: { ticket: Ticket }) {
  const formattedBookingDate = format(new Date(ticket.bookingTime), 'dd/MM/yyyy');
  const formattedBookingTime = format(new Date(ticket.bookingTime), 'dd/MM/yyyy HH:mm:ss');

  const stationHindiName = (name: string) => {
    const stationCode = name.split(' ')[0].toUpperCase();
    const hindiNames: { [key: string]: string } = {
        'NDLS': 'नई दिल्ली',
        'CSMT': 'छत्रपति शिवाजी महाराज टर्मिनस',
        'HWH': 'हावड़ा जंक्शन',
        'MAS': 'चेन्नई सेंट्रल',
        'SBC': 'केएसआर बेंगलुरु',
        'PUNE': 'पुणे जं',
        'HYB': 'हैदराबाद डेक्कन',
        'ADI': 'अहमदाबाद जंक्शन',
        'JP': 'जयपुर जंक्शन',
        'LKO': 'लखनऊ चारबाग',
        'BPL': 'भोपाल जंक्शन',
        'PNBE': 'पटना जंक्शन',
        'GHY': 'गुवाहाटी',
        'TVC': 'तिरुवनंतपुरम सेंट्रल',
        'BBS': 'भुवनेश्वर',
        'SC': 'सिकंदराबाद जंक्शन',
        'BZA': 'विजयवाड़ा जंक्शन',
        'NGP': 'नागपुर जंक्शन',
        'ALD': 'इलाहाबाद जंक्शन',
        'BSB': 'वाराणसी जंक्शन',
    };
    return hindiNames[stationCode] || name;
  }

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
        <div className="bg-[#00FFFF] p-4 space-y-8 py-24">
            <h2 className="text-center font-bold text-3xl">HAPPY JOURNEY</h2>
            <div className="flex justify-between items-start">
                <div className="w-1/2">
                    <p className="font-bold text-5xl">₹{ticket.amount.toFixed(2)}/-</p>
                    <p className="text-2xl">UTS No: {ticket.utsNumber.replace('UTS', '')}</p>
                </div>
                <div className="text-center font-bold text-2xl">{ticket.journeyType}</div>
                <div className="w-1/2 text-right">
                    <p className="text-2xl">{formattedBookingDate}</p>
                    <p className="text-2xl">{Math.floor(100000000 + Math.random() * 900000000)}</p>
                </div>
            </div>

            <div className="space-y-4 py-2">
                <StationInfo direction="S" hindiName={stationHindiName(ticket.fromStation)} englishName={ticket.fromStation} />
                <StationInfo direction="D" hindiName={stationHindiName(ticket.toStation)} englishName={ticket.toStation} />
            </div>
            
            <div className="text-2xl">
                <p>Adult: {ticket.adults} <span className="ml-4">Child: {ticket.children}</span></p>
            </div>

            <div className="grid grid-cols-2 mt-2 text-2xl">
              <div>
                  <p className="text-xl">CLASS</p>
                  <p className="font-bold font-devanagari text-2xl">{ticket.class === 'SECOND' ? 'द्वितीय' : 'प्रथम'}</p>
                  <p className="font-bold text-2xl -mt-1">{ticket.class}</p>
              </div>
               <div className="text-right">
                  <p className="text-xl">TRAIN TYPE</p>
                  <p className="font-bold font-devanagari text-2xl">{trainTypeHindiName(ticket.trainType)}</p>
                  <p className="font-bold text-2xl -mt-1">{ticket.trainType.replace('MAIL/EXPRESS', 'MAIL/EXP')}</p>
              </div>
            </div>
            
            <div className="text-xl mt-2 space-y-1">
                <p>SAC:{Math.floor(100000 + Math.random() * 900000)} IR:{Math.random().toString(36).substring(2, 15).toUpperCase()}</p>
                <p>Commence Journey Within 3Hrs or Dep. of First Train</p>
            </div>
            <hr className="border-t-2 border-dashed border-blue-500 my-2" />
            <div className="flex justify-between items-end mt-2">
                <div>
                    <p className="font-bold text-3xl">R{Math.floor(100000 + Math.random() * 900000)}</p>
                    <p className="text-xl">Booking Time: {formattedBookingTime}</p>
                </div>
                <p className="text-xl">Distance: {ticket.distance.toFixed(2)} KM</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
