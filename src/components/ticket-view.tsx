import type { Ticket } from '@/lib/types';
import { format } from 'date-fns';
import { Card, CardContent } from './ui/card';

const StationInfo = ({ direction, hindiName, englishName }: { direction: 'S' | 'D', hindiName: string, englishName: string}) => (
    <div className="flex items-start gap-2">
        <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-xs ${direction === 'S' ? 'bg-green-500' : 'bg-red-500'}`}>
            {direction}
        </div>
        <div>
            <p className="font-bold font-devanagari">{hindiName}</p>
            <p className="font-bold -mt-1">{englishName}</p>
        </div>
    </div>
);

export default function TicketView({ ticket }: { ticket: Ticket }) {
  const formattedBookingDate = format(new Date(ticket.bookingTime), 'dd/MM/yyyy');
  const formattedBookingTime = format(new Date(ticket.bookingTime), 'dd/MM/yyyy HH:mm:ss');
  
  const stationName = (name: string) => name.split(' ')[0];
  const stationHindiName = (name: string) => {
    // This is a mock translation. In a real app, you'd use a library or API.
    switch(name.toUpperCase()) {
        case 'NEW': return 'नई दिल्ली';
        case 'MUMBAI': return 'मुंबई';
        case 'HOWRAH': return 'हावड़ा';
        case 'CHENNAI': return 'चेन्नई';
        case 'KSR': return 'केएसआर बेंगलुरु';
        case 'PUNE': return 'पुणे जं';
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
        default: return 'स्टेशन';
    }
  }

  const trainTypeHindiName = (trainType: 'ORDINARY' | 'MAIL/EXPRESS' | 'SUPERFAST') => {
    switch(trainType) {
        case 'ORDINARY': return 'साधारण';
        case 'MAIL/EXPRESS': return 'मेल/एक्सप्रेस';
        case 'SUPERFAST': return 'सुपरफास्ट';
    }
  };

  const trainTypeEnglishDisplay = (trainType: 'ORDINARY' | 'MAIL/EXPRESS' | 'SUPERFAST') => {
    switch(trainType) {
        case 'MAIL/EXPRESS': return 'MAIL/EXP';
        default: return trainType;
    }
  }


  return (
    <Card className="max-w-md mx-auto shadow-2xl border-none overflow-hidden rounded-lg">
      <CardContent className="p-0 text-black">
        <div className="bg-[#00FFFF] p-3 space-y-2">
            <h2 className="text-center font-bold">HAPPY JOURNEY</h2>
            <div className="flex justify-between items-start">
                <div className="w-1/3">
                    <p className="font-bold text-2xl">₹{ticket.amount.toFixed(2)}/-</p>
                    <p className="text-xs">UTS No: {ticket.utsNumber.replace('UTS', '')}</p>
                </div>
                <div className="w-1/3 text-center">
                    <p className="font-bold">{ticket.journeyType}</p>
                </div>
                <div className="w-1/3 text-right">
                    <p className="text-xs">{formattedBookingDate}</p>
                    <p className="text-xs">{Math.floor(1000000000 + Math.random() * 9000000000)}</p>
                </div>
            </div>

            <hr className="border-t-2 border-dashed border-blue-500 my-2" />

            <div className="space-y-2">
                <StationInfo direction="S" hindiName={stationHindiName(stationName(ticket.fromStation))} englishName={ticket.fromStation} />
                <StationInfo direction="D" hindiName={stationHindiName(stationName(ticket.toStation))} englishName={ticket.toStation} />
            </div>

            <div className="flex justify-between items-center text-sm mt-2">
                <p>Adult: {ticket.adults}</p>
                <p>Child: {ticket.children}</p>
            </div>
            
            <div className="flex justify-between mt-2">
                <div>
                    <p className="text-xs">CLASS</p>
                    <p className="font-bold font-devanagari text-sm">{ticket.class === 'SECOND' ? 'द्वितीय' : 'प्रथम'}</p>
                    <p className="font-bold text-sm -mt-1">{ticket.class}</p>
                </div>
                 <div className="text-right">
                    <p className="text-xs">TRAIN TYPE</p>
                    <p className="font-bold font-devanagari text-sm">{trainTypeHindiName(ticket.trainType)}</p>
                    <p className="font-bold text-sm -mt-1">{trainTypeEnglishDisplay(ticket.trainType)}</p>
                </div>
            </div>
            
            <div className="text-xs mt-2">
                <p>SAC:{Math.floor(100000 + Math.random() * 900000)} IR:{Math.random().toString(36).substring(2, 15).toUpperCase()}</p>
                <p>Commence Journey Within 3Hrs or Dep. of First Train</p>
            </div>

            <div className="flex justify-between items-end mt-2">
                <div>
                    <p className="font-bold text-xl">R{Math.floor(100000 + Math.random() * 900000)}</p>
                    <p className="text-xs">Booking Time: {formattedBookingTime}</p>
                </div>
                <p className="text-xs">Distance: {ticket.distance.toFixed(2)} KM</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
