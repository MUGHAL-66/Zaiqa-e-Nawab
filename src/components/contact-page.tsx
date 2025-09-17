import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Calendar, Crown, Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-[#FFD54F]" />,
      title: "Visit Our Restaurant",
      content: [
        "Royal Plaza, Heritage Square",
        "Downtown Culinary District",
        "New Delhi, Delhi 110001",
        "India"
      ]
    },
    {
      icon: <Phone className="h-6 w-6 text-[#FFD54F]" />,
      title: "Call Us",
      content: [
        "Main: +91 11 2345 6789",
        "Reservations: +91 11 2345 6790",
        "Events: +91 11 2345 6791",
        "WhatsApp: +91 98765 43210"
      ]
    },
    {
      icon: <Mail className="h-6 w-6 text-[#FFD54F]" />,
      title: "Email Us",
      content: [
        "info@zaiqaenawab.com",
        "reservations@zaiqaenawab.com",
        "events@zaiqaenawab.com",
        "feedback@zaiqaenawab.com"
      ]
    },
    {
      icon: <Clock className="h-6 w-6 text-[#FFD54F]" />,
      title: "Opening Hours",
      content: [
        "Monday - Thursday: 12:00 PM - 11:00 PM",
        "Friday - Saturday: 12:00 PM - 12:00 AM",
        "Sunday: 12:00 PM - 10:00 PM",
        "Kitchen closes 30 mins before"
      ]
    }
  ];

  const socialLinks = [
    { icon: <Instagram className="h-5 w-5" />, name: "Instagram", handle: "@zaiqaenawab" },
    { icon: <Facebook className="h-5 w-5" />, name: "Facebook", handle: "ZaiqaeNawab" },
    { icon: <Twitter className="h-5 w-5" />, name: "Twitter", handle: "@zaiqaenawab" }
  ];

  return (
    <div className="min-h-screen bg-[#0F52BA] pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1755311905712-1a9216f7326f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwbG9jYXRpb24lMjBidWlsZGluZyUyMGV4dGVyaW9yJTIwZWxlZ2FudHxlbnwxfHx8fDE3NTgxMzAyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Restaurant exterior location"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/80 via-[#0F52BA]/60 to-[#111111]/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-6">
            <Badge className="bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30 px-6 py-3 rounded-full backdrop-blur-sm">
              <MessageCircle className="h-4 w-4 mr-2" />
              We'd Love to Hear From You
            </Badge>
          </div>
          <h1 className="text-white mb-6">Get in Touch</h1>
          <p className="text-xl text-[#F5F5DC] max-w-3xl mx-auto leading-relaxed">
            Connect with us for reservations, inquiries, or simply to share your royal dining experience
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gradient-to-b from-[#0F52BA] to-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="bg-[#111111]/80 backdrop-blur-sm border-[#F5F5DC]/20 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-[#F5F5DC] flex items-center gap-3 group-hover:text-[#FFD54F] transition-colors duration-300">
                      {info.icon}
                      {info.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-[#E5E7EB] space-y-1">
                      {info.content.map((line, lineIndex) => (
                        <p key={lineIndex} className="leading-relaxed">{line}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Social Media */}
              <Card className="bg-[#111111]/80 backdrop-blur-sm border-[#F5F5DC]/20 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#F5F5DC] flex items-center gap-3">
                    <Crown className="h-6 w-6 text-[#FFD54F]" />
                    Follow Our Journey
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {socialLinks.map((social, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-[#0F52BA]/20 rounded-xl hover:bg-[#0F52BA]/30 transition-colors duration-300 cursor-pointer">
                        <div className="text-[#FFD54F]">{social.icon}</div>
                        <div>
                          <p className="text-[#F5F5DC] font-medium">{social.name}</p>
                          <p className="text-[#E5E7EB] text-sm">{social.handle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form and Map */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact Form */}
              <Card className="bg-[#111111]/80 backdrop-blur-sm border-[#F5F5DC]/20 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-[#F5F5DC] flex items-center gap-3">
                    <Send className="h-6 w-6 text-[#FFD54F]" />
                    Send us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-[#F5F5DC]">Your Name *</Label>
                          <Input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl h-12 focus:border-[#FFD54F] focus:ring-[#FFD54F]/20"
                            placeholder="Enter your full name"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-[#F5F5DC]">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl h-12 focus:border-[#FFD54F] focus:ring-[#FFD54F]/20"
                            placeholder="Enter your email"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-[#F5F5DC]">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl h-12 focus:border-[#FFD54F] focus:ring-[#FFD54F]/20"
                            placeholder="Your phone number"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="subject" className="text-[#F5F5DC]">Subject *</Label>
                          <Input
                            id="subject"
                            type="text"
                            value={formData.subject}
                            onChange={(e) => handleInputChange('subject', e.target.value)}
                            className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl h-12 focus:border-[#FFD54F] focus:ring-[#FFD54F]/20"
                            placeholder="What is this regarding?"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-[#F5F5DC]">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleInputChange('message', e.target.value)}
                          className="bg-[#0F52BA]/20 border-[#F5F5DC]/30 text-white placeholder:text-white/50 rounded-2xl focus:border-[#FFD54F] focus:ring-[#FFD54F]/20 min-h-[120px]"
                          placeholder="Tell us how we can help you..."
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-[#F5F5DC] to-[#FFD54F] text-[#111111] hover:from-[#FFD54F] hover:to-[#F5F5DC] rounded-2xl h-12 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <Send className="h-4 w-4" />
                        Send Message
                      </Button>
                    </form>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-[#FFD54F]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Send className="h-8 w-8 text-[#FFD54F]" />
                      </div>
                      <h3 className="text-[#F5F5DC] mb-4">Message Sent Successfully!</h3>
                      <p className="text-[#E5E7EB]">
                        Thank you for reaching out to us. We'll get back to you within 24 hours.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Enhanced Map Placeholder */}
              <Card className="bg-[#111111]/80 backdrop-blur-sm border-[#F5F5DC]/20 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#F5F5DC] flex items-center gap-3">
                    <MapPin className="h-6 w-6 text-[#FFD54F]" />
                    Find Us
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-80 bg-gradient-to-br from-[#0F52BA]/50 via-[#111111]/70 to-[#FFD54F]/20 rounded-b-lg flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/api/placeholder/800/400')] bg-cover bg-center opacity-20"></div>
                    <div className="relative z-10 text-center">
                      <MapPin className="h-16 w-16 text-[#FFD54F] mx-auto mb-6" />
                      <h3 className="text-[#F5F5DC] mb-4">Royal Plaza, Heritage Square</h3>
                      <p className="text-[#E5E7EB] mb-6">Downtown Culinary District, New Delhi</p>
                      <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Badge className="bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30 px-4 py-2">
                          Valet Parking Available
                        </Badge>
                        <Badge className="bg-[#0F52BA]/20 text-[#0F52BA] border border-[#0F52BA]/30 px-4 py-2">
                          Metro: Heritage Square Station
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 bg-[#111111]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[#F5F5DC] mb-8">Need Immediate Assistance?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-[#0F52BA]/20 border-[#FFD54F]/30 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 text-[#FFD54F] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-[#F5F5DC] mb-2">Call for Reservations</h3>
                <p className="text-[#E5E7EB] mb-2">+91 11 2345 6790</p>
                <Badge className="bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30 text-xs">
                  Available 24/7
                </Badge>
              </CardContent>
            </Card>

            <Card className="bg-[#0F52BA]/20 border-[#FFD54F]/30 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <MessageCircle className="h-8 w-8 text-[#FFD54F] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-[#F5F5DC] mb-2">WhatsApp Us</h3>
                <p className="text-[#E5E7EB] mb-2">+91 98765 43210</p>
                <Badge className="bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30 text-xs">
                  Quick Response
                </Badge>
              </CardContent>
            </Card>

            <Card className="bg-[#0F52BA]/20 border-[#FFD54F]/30 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <Calendar className="h-8 w-8 text-[#FFD54F] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-[#F5F5DC] mb-2">Book Online</h3>
                <p className="text-[#E5E7EB] mb-2">Instant Confirmation</p>
                <Badge className="bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30 text-xs">
                  No Wait Time
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}