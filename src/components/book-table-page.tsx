import { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, User, CheckCircle, Heart, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookTablePageProps {
  onNavigate: (page: string) => void;
}

export function BookTablePage({ onNavigate }: BookTablePageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    specialRequests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'
  ];

  const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '',
        specialRequests: ''
      });
    }, 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1608517906872-843f86b6642f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwdGFibGUlMjBzZXR1cCUyMGVsZWdhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzU4MTMwMDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Luxury restaurant table setup"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F52BA]/80 via-[#111111]/60 to-[#0F52BA]/80"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-block mb-6">
            <Badge className="bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30 px-6 py-3 rounded-full backdrop-blur-sm">
              <Sparkles className="h-4 w-4 mr-2" />
              Reserve Your Royal Experience
            </Badge>
          </div>
          <h1 className="text-white mb-6">
            Book Your Table
          </h1>
          <p className="text-xl text-[#F5F5DC] max-w-2xl mx-auto leading-relaxed">
            Secure your seat for an unforgettable culinary journey through royal Indian flavors
          </p>
        </div>
      </section>

      {/* Main Booking Section */}
      <section className="py-20 bg-gradient-to-b from-[#0F52BA] to-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Side - Booking Form */}
            <div className="relative">
              <Card className="bg-[#111111]/80 backdrop-blur-sm border-[#F5F5DC]/20 shadow-2xl">
                <CardContent className="p-8">
                  {!isSubmitted ? (
                    <>
                      <div className="mb-8">
                        <h2 className="text-[#F5F5DC] mb-3">Make a Reservation</h2>
                        <p className="text-[#E5E7EB]">
                          Fill in your details below and we'll prepare your royal dining experience
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name" className="text-[#F5F5DC]">Full Name</Label>
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#F5F5DC]/50" />
                              <Input
                                id="name"
                                type="text"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                className="pl-12 bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl h-14 focus:border-[#FFD54F] focus:ring-[#FFD54F]/20"
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="email" className="text-[#F5F5DC]">Email Address</Label>
                            <div className="relative">
                              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#F5F5DC]/50" />
                              <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                className="pl-12 bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl h-14 focus:border-[#FFD54F] focus:ring-[#FFD54F]/20"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-[#F5F5DC]">Phone Number</Label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#F5F5DC]/50" />
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="Enter your phone number"
                              value={formData.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                              className="pl-12 bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl h-14 focus:border-[#FFD54F] focus:ring-[#FFD54F]/20"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="date" className="text-[#F5F5DC]">Date</Label>
                            <div className="relative">
                              <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#F5F5DC]/50" />
                              <Input
                                id="date"
                                type="date"
                                min={today}
                                value={formData.date}
                                onChange={(e) => handleInputChange('date', e.target.value)}
                                className="pl-12 bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white rounded-2xl h-14 focus:border-[#FFD54F] focus:ring-[#FFD54F]/20"
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="time" className="text-[#F5F5DC]">Time</Label>
                            <Select value={formData.time} onValueChange={(value) => handleInputChange('time', value)} required>
                              <SelectTrigger className="h-14 bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white rounded-2xl focus:border-[#FFD54F] focus:ring-[#FFD54F]/20">
                                <div className="flex items-center">
                                  <Clock className="h-5 w-5 text-[#F5F5DC]/50 mr-3" />
                                  <SelectValue placeholder="Select time" />
                                </div>
                              </SelectTrigger>
                              <SelectContent className="bg-[#111111] border-[#F5F5DC]/20 rounded-xl">
                                {timeSlots.map((time) => (
                                  <SelectItem key={time} value={time} className="text-white hover:bg-[#0F52BA]/20">
                                    {time}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="guests" className="text-[#F5F5DC]">Guests</Label>
                            <Select value={formData.guests} onValueChange={(value) => handleInputChange('guests', value)} required>
                              <SelectTrigger className="h-14 bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white rounded-2xl focus:border-[#FFD54F] focus:ring-[#FFD54F]/20">
                                <div className="flex items-center">
                                  <Users className="h-5 w-5 text-[#F5F5DC]/50 mr-3" />
                                  <SelectValue placeholder="Guests" />
                                </div>
                              </SelectTrigger>
                              <SelectContent className="bg-[#111111] border-[#F5F5DC]/20 rounded-xl">
                                {guestOptions.map((guests) => (
                                  <SelectItem key={guests} value={guests} className="text-white hover:bg-[#0F52BA]/20">
                                    {guests} {guests === '1' ? 'Guest' : 'Guests'}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="requests" className="text-[#F5F5DC]">Special Requests (Optional)</Label>
                          <Textarea
                            id="requests"
                            placeholder="Any special dietary requirements, allergies, or celebration details..."
                            value={formData.specialRequests}
                            onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                            className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl focus:border-[#FFD54F] focus:ring-[#FFD54F]/20 min-h-[100px]"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full bg-gradient-to-r from-[#F5F5DC] to-[#FFD54F] text-[#111111] hover:from-[#FFD54F] hover:to-[#F5F5DC] rounded-2xl h-14 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                        >
                          Confirm Reservation
                        </Button>
                      </form>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <CheckCircle className="h-16 w-16 text-[#FFD54F] mx-auto mb-6" />
                      <h3 className="text-[#F5F5DC] mb-4">Reservation Confirmed!</h3>
                      <p className="text-[#E5E7EB] mb-6">
                        Thank you for choosing Zaiqa-e-Nawab. We'll send you a confirmation email shortly.
                      </p>
                      <div className="flex items-center justify-center text-[#FFD54F]">
                        <Heart className="h-5 w-5 mr-2" />
                        <span>We can't wait to serve you!</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Side - Restaurant Images and Info */}
            <div className="space-y-8">
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1757340346778-d7c84af3a937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBjYW5kbGVsaWdodCUyMHJvbWFudGljfGVufDF8fHx8MTc1ODEzMDA2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Restaurant interior with candlelight"
                  className="w-full h-80 object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 to-transparent rounded-3xl"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-[#F5F5DC] mb-2">Intimate Dining Experience</h3>
                  <p className="text-[#E5E7EB]">Perfect ambiance for romantic dinners and special celebrations</p>
                </div>
              </div>

              <Card className="bg-[#111111]/60 backdrop-blur-sm border-[#F5F5DC]/20 shadow-xl">
                <CardContent className="p-6">
                  <h3 className="text-[#F5F5DC] mb-4">Booking Information</h3>
                  <div className="space-y-3 text-[#E5E7EB]">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-[#FFD54F]" />
                      <span>Dinner: 5:00 PM - 11:00 PM</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-[#FFD54F]" />
                      <span>Maximum party size: 10 guests</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-[#FFD54F]" />
                      <span>For large groups: +91 98765 43210</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#0F52BA]/20 border-[#FFD54F]/30 shadow-xl">
                <CardContent className="p-6">
                  <h3 className="text-[#FFD54F] mb-4">Special Occasions</h3>
                  <p className="text-[#E5E7EB] mb-4">
                    Celebrating something special? Let us know in your reservation and we'll make it extra memorable with:
                  </p>
                  <ul className="text-[#E5E7EB] space-y-2">
                    <li>• Complimentary dessert for birthdays</li>
                    <li>• Rose petals for anniversaries</li>
                    <li>• Custom menu for business dinners</li>
                    <li>• Live traditional music on weekends</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#111111]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-[#F5F5DC] mb-6">Need Help with Your Reservation?</h2>
          <p className="text-[#E5E7EB] mb-8">
            Our hospitality team is here to assist you with any special requirements or questions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-[#F5F5DC] text-[#F5F5DC] hover:bg-[#F5F5DC] hover:text-[#111111] rounded-2xl px-8 py-3"
            >
              Contact Us
            </Button>
            <Button
              onClick={() => onNavigate('menu')}
              className="bg-[#F5F5DC] text-[#111111] hover:bg-[#FFD54F] rounded-2xl px-8 py-3"
            >
              View Menu
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}