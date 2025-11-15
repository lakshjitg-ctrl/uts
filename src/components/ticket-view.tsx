import type { Ticket } from '@/lib/types';
import { format } from 'date-fns';
import { Card, CardContent } from './ui/card';

const StationInfo = ({ direction, hindiName, englishName }: { direction: 'S' | 'D', hindiName: string, englishName: string}) => (
    <div className="flex items-start gap-2">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-lg ${direction === 'S' ? 'bg-green-500' : 'bg-red-500'}`}>
            {direction}
        </div>
        <div>
            <p className="font-bold font-devanagari text-2xl leading-tight">{hindiName}</p>
            <p className="font-bold text-xl -mt-1">{englishName}</p>
        </div>
    </div>
);

export default function TicketView({ ticket }: { ticket: Ticket }) {
  const formattedBookingDate = format(new Date(ticket.bookingTime), 'dd/MM/yyyy');
  const formattedBookingTime = format(new Date(ticket.bookingTime), 'dd/MM/yyyy HH:mm:ss');
  
  const stationName = (name: string) => name.split(' ')[0];
  const stationHindiName = (name: string) => {
    // A more robust solution would use a proper mapping or i18n library
    switch(name.toUpperCase().replace(' JN', '').replace(' CENTRAL', '')) {
        case 'NEW': return 'नई दिल्ली';
        case 'MUMBAI': return 'मुंबई';
        case 'HOWRAH': return 'हावड़ा';
        case 'CHENNAI': return 'चेन्नई';
        case 'KSR': return 'केएसआर बेंगलुरु';
        case 'PUNE': return 'पुणे';
        case 'HYDERABAD': return 'हैदराबाद';
        case 'AHMEDABAD': return 'अहमदाबाद';
        case 'JAIPUR': return 'जयपुर';
        case 'LUCKNOW': return 'लखनऊ';
        case 'BHOPAL': return 'भोपाल';
        case 'PNBE': return 'पटना';
        case 'GHY': return 'गुवाहाटी';
        case 'TVC': return 'तिरुवनंतपुरम';
        case 'BBS': return 'भुवनेश्वर';
        case 'SC': return 'सिकंदराबाद';
        case 'BZA': return 'विजयवाड़ा';
        case 'NGP': return 'नागपुर';
        case 'ALD': return 'इलाहाबाद';
        case 'BSB': return 'वाराणसी';
        case 'CSMT': return 'मुंबई';
        default: return 'स्टेशन';
    }
  }

  const trainTypeHindiName = (name: string) => {
      switch(name) {
          case 'ORDINARY': return 'साधारण';
          case 'MAIL/EXPRESS': return 'मेल / एक्सप्रेस';
          case 'SUPERFAST': return 'सुपरफास्ट';
          default: return name;
      }
  }

  const journeyTypeHindiName = (name: string) => {
    return name === 'JOURNEY' ? 'यात्रा' : 'वापसी';
  }

  return (
    <Card className="max-w-md mx-auto shadow-2xl border-none overflow-hidden rounded-lg">
      <CardContent className="p-0 text-black">
        <div className="bg-[#00FFFF] p-4 py-24 space-y-4">
            <h2 className="text-center font-bold text-2xl">HAPPY JOURNEY</h2>
            <div className="flex justify-between items-start">
                <div className="w-1/2">
                    <p className="font-bold text-4xl">₹{ticket.amount.toFixed(2)}/-</p>
                    <p className="text-lg">UTS No: {ticket.utsNumber.replace('UTS', '')}</p>
                </div>
                <div className="w-1/2 text-right">
                    <p className="font-bold font-devanagari text-2xl">{journeyTypeHindiName(ticket.journeyType)}</p>
                    <p className="font-bold text-xl -mt-1">{ticket.journeyType}</p>
                    <p className="text-lg">{formattedBookingDate}</p>
                    <p className="text-lg">{Math.floor(100000000 + Math.random() * 900000000)}</p>
                </div>
            </div>

            <div className="space-y-4 py-2">
                <StationInfo direction="S" hindiName={stationHindiName(stationName(ticket.fromStation))} englishName={ticket.fromStation} />
                <StationInfo direction="D" hindiName={stationHindiName(stationName(ticket.toStation))} englishName={ticket.toStation} />
            </div>
            
            <div className="text-xl">
                <p>Adult: {ticket.adults} <span className="ml-6">Child: {ticket.children}</span></p>
            </div>

            <div className="grid grid-cols-2 mt-2">
              <div>
                  <p className="text-lg">CLASS</p>
                  <p className="font-bold font-devanagari text-xl">{ticket.class === 'SECOND' ? 'द्वितीय' : 'प्रथम'}</p>
                  <p className="font-bold text-xl -mt-1">{ticket.class}</p>
              </div>
               <div className="text-right">
                  <p className="text-lg">TRAIN TYPE</p>
                  <p className="font-bold font-devanagari text-xl">{trainTypeHindiName(ticket.trainType)}</p>
                  <p className="font-bold text-xl -mt-1">{ticket.trainType.replace('MAIL/EXPRESS', 'MAIL/EXP')}</p>
              </div>
            </div>
            
            <div className="text-lg mt-2">
                <p>SAC:{Math.floor(100000 + Math.random() * 900000)} IR:{Math.random().toString(36).substring(2, 15).toUpperCase()}</p>
                <p>Commence Journey Within 3Hrs or Dep. of First Train</p>
            </div>
            <hr className="border-t-2 border-dashed border-blue-500 my-4" />
            <div className="flex justify-between items-end mt-2">
                <div>
                    <p className="font-bold text-3xl">R{Math.floor(100000 + Math.random() * 900000)}</p>
                    <p className="text-lg">Booking Time: {formattedBookingTime}</p>
                </div>
                <p className="text-lg">Distance: {ticket.distance.toFixed(2)} KM</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
