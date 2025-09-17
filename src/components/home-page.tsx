import { Star, Award, Clock, Utensils, Crown, Diamond, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Crown,
      title: "Royal Culinary Experience",
      description: "Indulge in our chef's masterpiece creations, crafted with the finest ingredients from around the world",
      color: "from-[#B8860B] to-[#FFBF00]"
    },
    {
      icon: Diamond,
      title: "Exquisite Ambiance",
      description: "Dine in elegance with our luxurious interior design, crystal chandeliers, and premium table settings",
      color: "from-[#E8B4A0] to-[#F7E7CE]"
    },
    {
      icon: Award,
      title: "Michelin Recognition",
      description: "Awarded for excellence in fine dining, service quality, and innovative culinary presentations",
      color: "from-[#50C878] to-[#B87333]"
    },
    {
      icon: Sparkles,
      title: "VIP Service",
      description: "Experience personalized service with our dedicated sommelier and private dining options",
      color: "from-[#4A148C] to-[#800020]"
    }
  ];

  const dishes = [
    {
      name: "Wagyu Beef Wellington",
      description: "Prime wagyu beef wrapped in delicate pastry with truffle and foie gras",
      price: "$185",
      image: "https://images.unsplash.com/photo-1750943024048-a4c9912b1425?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMHBsYXRpbmclMjBlbGVnYW50fGVufDF8fHx8MTc1ODA5NjA0N3ww&ixlib=rb-4.1.0&q=80&w=400"
    },
    {
      name: "Lobster Thermidor Royal",
      description: "Fresh Maine lobster with champagne cream sauce and caviar garnish",
      price: "$165",
      image: "https://images.unsplash.com/photo-1724232550308-ce862f34a5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaGVmJTIwY29va2luZyUyMGZsYW1lc3xlbnwxfHx8fDE3NTgxMzA5MjR8MA&ixlib=rb-4.1.0&q=80&w=400"
    },
    {
      name: "Gold Leaf Risotto",
      description: "Creamy saffron risotto with black truffle and 24-karat gold leaf",
      price: "$145",
      image: "https://images.unsplash.com/photo-1560145725-8cbf9768b73a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2luZSUyMGdsYXNzJTIwZGluaW5nfGVufDF8fHx8MTc1ODEzMDkzMXww&ixlib=rb-4.1.0&q=80&w=400"
    }
  ];

  const testimonials = [
    {
      name: "Victoria Sterling",
      role: "Food Critic, Epicurean Magazine",
      comment: "An absolutely transcendent dining experience. Zaiqa-e-Nawab sets the gold standard for luxury cuisine.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b804?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "James Harrison",
      role: "Celebrity Chef",
      comment: "The artistry and flavors here are unmatched. A true culinary palace that deserves every accolade.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Isabella Rodriguez",
      role: "Wine Connoisseur",
      comment: "Their sommelier selection is extraordinary. Each pairing elevates the dining experience to new heights.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <div className="relative">
      {/* Hero Section with Parallax Effect */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1745818016691-14c4020a73ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc1ODEyOTE5Nnww&ixlib=rb-4.1.0&q=80&w=1080')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-[#4A148C]/40 to-black/80" />
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 text-[#FFBF00] animate-bounce">
          <Crown className="w-8 h-8" />
        </div>
        <div className="absolute top-32 right-20 text-[#F7E7CE] animate-pulse">
          <Diamond className="w-6 h-6" />
        </div>
        <div className="absolute bottom-40 left-16 text-[#B8860B] animate-bounce delay-300">
          <Sparkles className="w-7 h-7" />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <Badge className="mb-6 bg-gradient-to-r from-[#B8860B] to-[#FFBF00] text-[#0A0A0A] px-6 py-2 text-lg">
            ✨ Michelin Starred Excellence ✨
          </Badge>
          
          <h1 className="mb-6 bg-gradient-to-r from-[#F8F8FF] via-[#F7E7CE] to-[#FFBF00] bg-clip-text text-transparent animate-fade-in">
            Experience Royal Culinary Artistry
          </h1>
          
          <p className="text-2xl text-[#E5E4E2] mb-8 max-w-3xl mx-auto leading-relaxed">
            Where every dish tells a story of magnificence, and every moment becomes a treasured memory in our palace of flavors
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              onClick={() => onNavigate('book-table')}
              className="bg-gradient-to-r from-[#B8860B] to-[#FFBF00] text-[#0A0A0A] px-12 py-4 text-xl rounded-full hover:from-[#FFBF00] hover:to-[#B8860B] transition-all duration-500 transform hover:scale-105 hover:shadow-2xl border-2 border-[#F7E7CE]/30"
            >
              <Crown className="w-5 h-5 mr-2" />
              Reserve Your Table
            </Button>
            
            <Button
              onClick={() => onNavigate('menu')}
              variant="outline"
              className="border-2 border-[#F7E7CE] text-[#F7E7CE] px-12 py-4 text-xl rounded-full hover:bg-[#F7E7CE] hover:text-[#0A0A0A] transition-all duration-500 transform hover:scale-105 backdrop-blur-sm"
            >
              <Utensils className="w-5 h-5 mr-2" />
              Explore Menu
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#F7E7CE] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#FFBF00] rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A]/95 to-[#1C1C1C]/95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNCODg2MEIiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0SDB2Mmg0djRoMnYtNGg0di0ySDZ6TTYgNFYwSDR2NEgwdjJoNHY0aDJWNmg0VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-[#4A148C] to-[#800020] text-[#F8F8FF] px-4 py-2">
              Why Zaiqa-e-Nawab
            </Badge>
            <h2 className="mb-6 text-[#F8F8FF]">The Pinnacle of Luxury Dining</h2>
            <p className="text-xl text-[#E5E4E2] max-w-3xl mx-auto">
              Discover what makes our restaurant the most coveted dining destination for discerning connoisseurs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group bg-gradient-to-br from-[#1C1C1C]/80 to-[#0A0A0A]/80 border-[#B8860B]/30 hover:border-[#FFBF00]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-[#0A0A0A]" />
                  </div>
                  <h3 className="mb-4 text-[#F7E7CE]">{feature.title}</h3>
                  <p className="text-[#E5E4E2] leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4A148C]/20 via-[#800020]/20 to-[#4A148C]/20" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-[#B8860B] to-[#FFBF00] text-[#0A0A0A] px-4 py-2">
              Chef's Masterpieces
            </Badge>
            <h2 className="mb-6 text-[#F8F8FF]">Signature Culinary Creations</h2>
            <p className="text-xl text-[#E5E4E2] max-w-3xl mx-auto">
              Each dish is a work of art, meticulously crafted to deliver an unforgettable gastronomic journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {dishes.map((dish, index) => (
              <Card key={index} className="group bg-gradient-to-br from-[#1C1C1C]/90 to-[#0A0A0A]/90 border-[#B8860B]/30 hover:border-[#FFBF00]/50 overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-[#B8860B] to-[#FFBF00] text-[#0A0A0A]">
                      {dish.price}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="mb-3 text-[#F7E7CE] group-hover:text-[#FFBF00] transition-colors">{dish.name}</h3>
                  <p className="text-[#E5E4E2] leading-relaxed">{dish.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => onNavigate('menu')}
              className="bg-gradient-to-r from-[#B8860B] to-[#FFBF00] text-[#0A0A0A] px-8 py-3 rounded-full hover:from-[#FFBF00] hover:to-[#B8860B] transition-all duration-500 transform hover:scale-105"
            >
              View Complete Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A]/95 to-[#1C1C1C]/95" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1599021118560-0d3df08ff646?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwY2hhbmRlbGillcnxlbnwxfHx8fDE3NTgxMzA5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080')`
          }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-[#4A148C] to-[#800020] text-[#F8F8FF] px-4 py-2">
              What Critics Say
            </Badge>
            <h2 className="mb-6 text-[#F8F8FF]">Acclaim from Culinary Experts</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gradient-to-br from-[#1C1C1C]/80 to-[#0A0A0A]/80 border-[#B8860B]/30 hover:border-[#FFBF00]/50 transition-all duration-500 hover:scale-105 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#FFBF00] fill-current" />
                    ))}
                  </div>
                  <p className="text-[#E5E4E2] mb-6 italic leading-relaxed">"{testimonial.comment}"</p>
                  <div className="flex items-center">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-[#B8860B]"
                    />
                    <div>
                      <h4 className="text-[#F7E7CE]">{testimonial.name}</h4>
                      <p className="text-[#B8860B]">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1574288361601-74b6d68ec626?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwY3V0bGVyeSUyMHRhYmxlJTIwc2V0dGluZ3xlbnwxfHx8fDE3NTgxMzA5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4A148C]/80 via-[#800020]/80 to-[#4A148C]/80" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Crown className="w-16 h-16 mx-auto mb-6 text-[#FFBF00]" />
          <h2 className="mb-6 text-[#F8F8FF]">Begin Your Royal Culinary Journey</h2>
          <p className="text-xl text-[#E5E4E2] mb-8 leading-relaxed">
            Reserve your table now and step into a world where culinary dreams become reality. 
            Limited seating available for the ultimate luxury dining experience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              onClick={() => onNavigate('book-table')}
              className="bg-gradient-to-r from-[#B8860B] to-[#FFBF00] text-[#0A0A0A] px-10 py-4 text-lg rounded-full hover:from-[#FFBF00] hover:to-[#B8860B] transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
            >
              <Clock className="w-5 h-5 mr-2" />
              Book Your Experience
            </Button>
            
            <Button
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-2 border-[#F7E7CE] text-[#F7E7CE] px-10 py-4 text-lg rounded-full hover:bg-[#F7E7CE] hover:text-[#0A0A0A] transition-all duration-500 transform hover:scale-105"
            >
              Contact Concierge
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}