import { useState } from 'react';
import { Calendar, Clock, Users, MessageCircle, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface BookingPageProps {
  onNavigate: (page: string) => void;
}

export function BookingPage({ onNavigate }: BookingPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '',
    date: '',
    time: '',
    specialRequest: ''
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    setShowSuccessModal(true);
    
    // Reset form after successful submission
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        guests: '',
        date: '',
        time: '',
        specialRequest: ''
      });
    }, 2000);
  };

  const timeSlots = [
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', 
    '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ];

  const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8+'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F52BA] to-[#111111] pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-white mb-4">Reserve Your Table</h1>
          <p className="text-[#F5F5DC] max-w-2xl mx-auto">
            Book your dining experience at Zaiqa-e-Nawab and let us create unforgettable moments for you
          </p>
        </div>

        {/* Booking Form */}
        <Card className="bg-[#111111] border-none shadow-2xl">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-[#F5F5DC]">Make a Reservation</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#F5F5DC]">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-[#E5E7EB]/60 focus:border-[#FFD54F] rounded-xl"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#F5F5DC]">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-[#E5E7EB]/60 focus:border-[#FFD54F] rounded-xl"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-[#F5F5DC]">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-[#E5E7EB]/60 focus:border-[#FFD54F] rounded-xl"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              {/* Reservation Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="text-[#F5F5DC] flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#FFD54F]" />
                    Number of Guests
                  </Label>
                  <Select value={formData.guests} onValueChange={(value) => handleInputChange('guests', value)}>
                    <SelectTrigger className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white rounded-xl">
                      <SelectValue placeholder="Select guests" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#111111] border-[#F5F5DC]/30">
                      {guestOptions.map((option) => (
                        <SelectItem key={option} value={option} className="text-white hover:bg-[#0F52BA]/20">
                          {option} {option === '1' ? 'Guest' : 'Guests'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date" className="text-[#F5F5DC] flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#FFD54F]" />
                    Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white rounded-xl"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-[#F5F5DC] flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#FFD54F]" />
                    Time
                  </Label>
                  <Select value={formData.time} onValueChange={(value) => handleInputChange('time', value)}>
                    <SelectTrigger className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white rounded-xl">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#111111] border-[#F5F5DC]/30">
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time} className="text-white hover:bg-[#0F52BA]/20">
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Special Requests */}
              <div className="space-y-2">
                <Label htmlFor="special-request" className="text-[#F5F5DC] flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[#FFD54F]" />
                  Special Requests (Optional)
                </Label>
                <Textarea
                  id="special-request"
                  value={formData.specialRequest}
                  onChange={(e) => handleInputChange('specialRequest', e.target.value)}
                  className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-[#E5E7EB]/60 focus:border-[#FFD54F] rounded-xl min-h-[100px]"
                  placeholder="Any dietary restrictions, special occasions, or seating preferences..."
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-[#F5F5DC] text-[#111111] hover:bg-[#FFD54F] hover:text-[#111111] py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Reserve Table
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Success Modal */}
        <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
          <DialogContent className="bg-[#111111] border-[#F5F5DC]/30 text-white">
            <DialogHeader>
              <DialogTitle className="text-[#F5F5DC] flex items-center gap-2 justify-center">
                <CheckCircle className="h-6 w-6 text-[#FFD54F]" />
                Reservation Confirmed!
              </DialogTitle>
            </DialogHeader>
            <div className="text-center py-6">
              <p className="text-[#E5E7EB] mb-4">
                Thank you for choosing Zaiqa-e-Nawab! Your table has been reserved successfully.
              </p>
              <p className="text-[#F5F5DC] mb-6">
                You will receive a confirmation email shortly with all the details.
              </p>
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => {
                    setShowSuccessModal(false);
                    onNavigate('home');
                  }}
                  className="bg-[#F5F5DC] text-[#111111] hover:bg-[#FFD54F] rounded-xl"
                >
                  Back to Home
                </Button>
                <Button
                  onClick={() => {
                    setShowSuccessModal(false);
                    onNavigate('menu');
                  }}
                  variant="outline"
                  className="border-[#F5F5DC] text-[#F5F5DC] hover:bg-[#F5F5DC] hover:text-[#111111] rounded-xl"
                >
                  View Menu
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}