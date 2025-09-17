import { Award, Heart, Star, Clock, Crown, Sparkles, ChefHat, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const whyChooseUs = [
    {
      icon: <Award className="h-8 w-8 text-[#FFD54F]" />,
      title: "Exceptional Quality",
      description: "We source only the finest ingredients and maintain the highest standards in every dish we serve."
    },
    {
      icon: <Heart className="h-8 w-8 text-[#FFD54F]" />,
      title: "Passion for Food",
      description: "Our chefs pour their heart and soul into every creation, bringing authentic flavors to life."
    },
    {
      icon: <Star className="h-8 w-8 text-[#FFD54F]" />,
      title: "Royal Tradition",
      description: "Inspired by the royal kitchens of the Nawabs, we preserve centuries-old culinary traditions."
    },
    {
      icon: <Clock className="h-8 w-8 text-[#FFD54F]" />,
      title: "Time-Honored Recipes",
      description: "Our recipes have been passed down through generations, refined to perfection over time."
    }
  ];

  const chefTeam = [
    {
      name: "Chef Rajesh Kumar",
      position: "Executive Chef",
      specialization: "Nawabi Cuisine Master",
      experience: "25+ Years",
      description: "Trained in the royal kitchens of Lucknow, Chef Rajesh brings authentic Mughal flavors to every dish."
    },
    {
      name: "Chef Priya Sharma",
      position: "Sous Chef",
      specialization: "Modern Indian Fusion",
      experience: "18+ Years", 
      description: "Expert in blending traditional techniques with contemporary presentation and innovative flavors."
    },
    {
      name: "Chef Mohammad Ali",
      position: "Tandoor Master",
      specialization: "Clay Oven Specialist",
      experience: "20+ Years",
      description: "Master of the tandoor, creating perfectly grilled meats and breads with ancient techniques."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0F52BA] pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1745818016691-14c4020a73ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwbHV4dXJ5fGVufDF8fHx8MTc1NzUxNTA4Nnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Fine dining restaurant interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/80 via-[#0F52BA]/60 to-[#111111]/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-6">
            <Badge className="bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30 px-6 py-3 rounded-full backdrop-blur-sm">
              <Crown className="h-4 w-4 mr-2" />
              Est. 2010 - Royal Heritage
            </Badge>
          </div>
          <h1 className="text-white mb-6">About Zaiqa-e-Nawab</h1>
          <p className="text-xl text-[#F5F5DC] max-w-3xl mx-auto leading-relaxed">
            Where culinary artistry meets royal tradition. Experience the authentic flavors and elegant 
            ambiance that have made us a destination for discerning food lovers.
          </p>
        </div>
      </section>

      {/* Heritage Story Section */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="h-8 w-8 text-[#FFD54F]" />
                <h2 className="text-[#F5F5DC]">Our Royal Heritage</h2>
              </div>
              <p className="text-[#E5E7EB] mb-6 leading-relaxed">
                Founded in 2010, Zaiqa-e-Nawab was born from a passion to bring the authentic 
                flavors of royal Indian cuisine to modern diners. Our name, which translates to 
                "The Taste of Royalty," reflects our commitment to serving dishes that were once 
                enjoyed in the palaces of the Mughal era.
              </p>
              <p className="text-[#E5E7EB] mb-6 leading-relaxed">
                Our culinary journey began when our founder, inspired by a visit to the historic 
                kitchens of Lucknow, decided to recreate the magnificent flavors that once graced 
                the tables of emperors and nobles. Each recipe in our collection has been carefully 
                researched and authenticated to ensure historical accuracy.
              </p>
              <p className="text-[#E5E7EB] leading-relaxed">
                Today, we continue to honor these culinary traditions while embracing modern 
                techniques and presentation, creating an unforgettable dining experience that 
                bridges the past and present.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-[#0F52BA]/20 rounded-xl border border-[#F5F5DC]/10">
                  <div className="text-2xl font-bold text-[#FFD54F] mb-2">15+</div>
                  <p className="text-[#F5F5DC] text-sm">Years of Excellence</p>
                </div>
                <div className="text-center p-4 bg-[#0F52BA]/20 rounded-xl border border-[#F5F5DC]/10">
                  <div className="text-2xl font-bold text-[#FFD54F] mb-2">25+</div>
                  <p className="text-[#F5F5DC] text-sm">Authentic Recipes</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1713780131281-61ec701ebb6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaGVmJTIwdHJhZGl0aW9uYWwlMjBraXRjaGVuJTIwY29va2luZ3xlbnwxfHx8fDE3NTgxMzAxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Indian chef in traditional kitchen"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#111111]/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <Badge className="bg-[#F5F5DC]/20 text-[#F5F5DC] border border-[#F5F5DC]/30 px-4 py-2 rounded-full backdrop-blur-sm">
                  Traditional Cooking Methods
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Team Section */}
      <section className="py-20 bg-gradient-to-b from-[#0F52BA] to-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <ChefHat className="h-8 w-8 text-[#FFD54F]" />
              <h2 className="text-white">Meet Our Master Chefs</h2>
            </div>
            <p className="text-[#F5F5DC] max-w-2xl mx-auto">
              Our culinary team combines traditional expertise with innovative techniques to create exceptional dining experiences
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefTeam.map((chef, index) => (
              <Card key={index} className="bg-[#111111]/80 backdrop-blur-sm border-[#F5F5DC]/20 shadow-2xl hover:shadow-3xl transition-all duration-500 group hover:-translate-y-3 overflow-hidden">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-[#0F52BA] to-[#FFD54F] flex items-center justify-center">
                    <ChefHat className="h-16 w-16 text-white/80" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-[#F5F5DC] mb-2">{chef.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30 text-xs">
                      {chef.position}
                    </Badge>
                    <Badge className="bg-[#0F52BA]/20 text-[#0F52BA] border border-[#0F52BA]/30 text-xs">
                      {chef.experience}
                    </Badge>
                  </div>
                  <p className="text-[#E5E7EB] text-sm mb-3 font-medium">{chef.specialization}</p>
                  <p className="text-[#E5E7EB] text-sm leading-relaxed">{chef.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[#F5F5DC] mb-4">Why Choose Zaiqa-e-Nawab</h2>
            <p className="text-[#E5E7EB] max-w-2xl mx-auto">
              Discover what sets us apart and makes every dining experience truly memorable
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card 
                key={index} 
                className="bg-[#0F52BA]/20 border-[#F5F5DC]/20 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-[#F5F5DC] mb-4">{item.title}</h3>
                  <p className="text-[#E5E7EB] leading-relaxed text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-r from-[#0F52BA] to-[#111111]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Crown className="h-8 w-8 text-[#FFD54F]" />
            <h2 className="text-white">Our Royal Mission</h2>
          </div>
          <p className="text-[#F5F5DC] mb-8 leading-relaxed text-lg">
            To create an extraordinary dining experience that celebrates the rich culinary heritage 
            of the Nawabs while providing exceptional service, premium ingredients, and an ambiance 
            that transports our guests to an era of royal elegance and sophistication.
          </p>
          <div className="bg-[#111111]/40 backdrop-blur-sm rounded-2xl p-6 border border-[#F5F5DC]/20">
            <p className="text-[#FFD54F] italic text-lg">
              "Every meal is a journey through time, every flavor tells a story of tradition."
            </p>
            <p className="text-[#E5E7EB] mt-2">- Founder's Philosophy</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1579705625203-9e335af5abc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyZXN0YXVyYW50JTIwc3RhZmYlMjB0ZWFtJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc1ODEzMDE3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Restaurant staff team"
                className="w-full h-80 object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#111111]/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <Badge className="bg-[#F5F5DC]/20 text-[#F5F5DC] border border-[#F5F5DC]/30 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Users className="h-4 w-4 mr-2" />
                  Professional Service Team
                </Badge>
              </div>
            </div>
            
            <div>
              <h2 className="text-[#F5F5DC] mb-6">Our Dedicated Team</h2>
              <p className="text-[#E5E7EB] mb-6 leading-relaxed">
                Behind every exceptional dining experience is our passionate team of professionals. 
                From our skilled chefs to our attentive service staff, every member is committed 
                to providing you with the royal treatment you deserve.
              </p>
              <p className="text-[#E5E7EB] mb-8 leading-relaxed">
                Our team undergoes continuous training in both culinary excellence and hospitality 
                service, ensuring that every guest receives the highest standard of care and attention.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#0F52BA]/20 rounded-xl border border-[#F5F5DC]/10">
                  <div className="flex items-center gap-3 mb-2">
                    <ChefHat className="h-5 w-5 text-[#FFD54F]" />
                    <span className="text-[#F5F5DC] font-medium">Kitchen Team</span>
                  </div>
                  <p className="text-[#E5E7EB] text-sm">8 Professional Chefs</p>
                </div>
                <div className="p-4 bg-[#0F52BA]/20 rounded-xl border border-[#F5F5DC]/10">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-5 w-5 text-[#FFD54F]" />
                    <span className="text-[#F5F5DC] font-medium">Service Team</span>
                  </div>
                  <p className="text-[#E5E7EB] text-sm">12 Service Staff</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-gradient-to-b from-[#0F52BA] to-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[#F5F5DC] mb-4">Recognition & Awards</h2>
          <p className="text-[#E5E7EB] mb-12 max-w-2xl mx-auto">
            Our commitment to excellence has been recognized by industry leaders and customers alike
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-[#111111]/60 backdrop-blur-sm border-[#FFD54F]/30 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <Star className="h-12 w-12 text-[#FFD54F] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-[#F5F5DC] mb-2">Best Indian Restaurant 2024</h3>
                <p className="text-[#E5E7EB]">City Food Awards</p>
                <Badge className="mt-3 bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30">
                  Winner
                </Badge>
              </CardContent>
            </Card>
            
            <Card className="bg-[#111111]/60 backdrop-blur-sm border-[#FFD54F]/30 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <Award className="h-12 w-12 text-[#FFD54F] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-[#F5F5DC] mb-2">Excellence in Service</h3>
                <p className="text-[#E5E7EB]">Hospitality Excellence Awards</p>
                <Badge className="mt-3 bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30">
                  Gold
                </Badge>
              </CardContent>
            </Card>
            
            <Card className="bg-[#111111]/60 backdrop-blur-sm border-[#FFD54F]/30 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <Heart className="h-12 w-12 text-[#FFD54F] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-[#F5F5DC] mb-2">Customer's Choice Award</h3>
                <p className="text-[#E5E7EB]">Restaurant Review Platform</p>
                <Badge className="mt-3 bg-[#FFD54F]/20 text-[#FFD54F] border border-[#FFD54F]/30">
                  2023 & 2024
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}