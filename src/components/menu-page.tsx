import { useState } from 'react';
import { Star, Crown, Leaf, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MenuPageProps {
  onNavigate: (page: string) => void;
}

export function MenuPage({ onNavigate }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState('starters');

  const categories = [
    { id: 'starters', label: 'Starters' },
    { id: 'mains', label: 'Main Courses' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Beverages' }
  ];

  const menuItems = {
    starters: [
      {
        id: 1,
        name: "Royal Seekh Kebabs",
        description: "Tender lamb mince with aromatic spices, grilled to perfection over charcoal",
        price: 18,
        image: "https://images.unsplash.com/photo-1657205937707-940bf77b2602?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW5kb29yaSUyMGNoaWNrZW4lMjBpbmRpYW4lMjBjdWlzaW5lfGVufDF8fHx8MTc1NzUxNTUxMnww&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: true,
        rating: 4.8,
        dietary: ["Gluten-Free"]
      },
      {
        id: 2,
        name: "Nawabi Samosas",
        description: "Crispy golden pastries filled with spiced potatoes, green peas, and fresh herbs",
        price: 12,
        image: "https://images.unsplash.com/photo-1697155836252-d7f969108b5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1vc2FzJTIwaW5kaWFuJTIwYXBwZXRpemVyfGVufDF8fHx8MTc1NzUxNTUyMnww&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: false,
        rating: 4.5,
        dietary: ["Vegetarian"]
      },
      {
        id: 3,
        name: "Tandoori Prawns",
        description: "Jumbo prawns marinated in yogurt and spices, cooked in clay oven",
        price: 22,
        image: "https://images.unsplash.com/photo-1728963228980-71c76178616a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBkaXNoJTIwZ291cm1ldCUyMGZvb2R8ZW58MXx8fHwxNzU3NTE1MDkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: true,
        rating: 4.7,
        dietary: ["Gluten-Free"]
      }
    ],
    mains: [
      {
        id: 4,
        name: "Emperor's Biryani",
        description: "Aromatic basmati rice layered with tender lamb, saffron, and exotic spices",
        price: 28,
        image: "https://images.unsplash.com/photo-1668941603934-9a303a01858a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwYmlyeWFuaSUyMHRvcCUyMHZpZXd8ZW58MXx8fHwxNzU3NTE1NTA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: true,
        rating: 4.9,
        dietary: ["Gluten-Free"]
      },
      {
        id: 5,
        name: "Butter Chicken Royale",
        description: "Tender chicken in rich, creamy tomato and butter sauce with aromatic spices",
        price: 24,
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJyeSUyMGluZGlhbiUyMGZvb2QlMjBzcGljeXxlbnwxfHx8fDE3NTc1MTU1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: false,
        rating: 4.8,
        dietary: ["Gluten-Free"]
      },
      {
        id: 6,
        name: "Tandoori Salmon",
        description: "Fresh Atlantic salmon marinated in yogurt and spices, cooked in tandoor",
        price: 32,
        image: "https://images.unsplash.com/photo-1728963228980-71c76178616a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBkaXNoJTIwZ291cm1ldCUyMGZvb2R8ZW58MXx8fHwxNzU3NTE1MDkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: false,
        rating: 4.7,
        dietary: ["Gluten-Free"]
      },
      {
        id: 7,
        name: "Paneer Makhani",
        description: "Fresh cottage cheese in rich, creamy tomato gravy with aromatic herbs",
        price: 20,
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJyeSUyMGluZGlhbiUyMGZvb2QlMjBzcGljeXxlbnwxfHx8fDE3NTc1MTU1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: false,
        rating: 4.6,
        dietary: ["Vegetarian", "Gluten-Free"]
      }
    ],
    desserts: [
      {
        id: 8,
        name: "Royal Kulfi",
        description: "Traditional Indian ice cream with cardamom, pistachios, and rose petals",
        price: 14,
        image: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWxhYiUyMGphbXVuJTIwaW5kaWFuJTIwZGVzc2VydHxlbnwxfHx8fDE3NTc0MTQ3Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: false,
        rating: 4.6,
        dietary: ["Vegetarian", "Gluten-Free"]
      },
      {
        id: 9,
        name: "Gulab Jamun Supreme",
        description: "Soft milk dumplings in rose-scented syrup with silver leaf garnish",
        price: 12,
        image: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWxhYiUyMGphbXVuJTIwaW5kaWFuJTIwZGVzc2VydHxlbnwxfHx8fDE3NTc0MTQ3Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: true,
        rating: 4.8,
        dietary: ["Vegetarian"]
      },
      {
        id: 10,
        name: "Rasmalai Royale",
        description: "Delicate cheese dumplings in sweetened, cardamom-flavored milk",
        price: 13,
        image: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWxhYiUyMGphbXVuJTIwaW5kaWFuJTIwZGVzc2VydHxlbnwxfHx8fDE3NTc0MTQ3Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: false,
        rating: 4.5,
        dietary: ["Vegetarian"]
      }
    ],
    drinks: [
      {
        id: 11,
        name: "Nawabi Lassi",
        description: "Creamy yogurt drink with rose petals, cardamom, and chopped pistachios",
        price: 8,
        image: "https://images.unsplash.com/photo-1609670438772-9cf3afc5052b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNhbGElMjBjaGFpJTIwdGVhJTIwaW5kaWFufGVufDF8fHx8MTc1NzUxNTUyNXww&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: true,
        rating: 4.4,
        dietary: ["Vegetarian", "Gluten-Free"]
      },
      {
        id: 12,
        name: "Royal Masala Chai",
        description: "Traditional spiced tea with cardamom, ginger, and aromatic herbs",
        price: 6,
        image: "https://images.unsplash.com/photo-1609670438772-9cf3afc5052b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNhbGElMjBjaGFpJTIwdGVhJTIwaW5kaWFufGVufDF8fHx8MTc1NzUxNTUyNXww&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: false,
        rating: 4.3,
        dietary: ["Vegetarian", "Gluten-Free"]
      },
      {
        id: 13,
        name: "Fresh Lime Soda",
        description: "Refreshing lime drink with mint, black salt, and sparkling water",
        price: 5,
        image: "https://images.unsplash.com/photo-1635548004572-608d464853be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NrdGFpbCUyMGRyaW5rcyUyMHJlc3RhdXJhbnQlMjBiYXJ8ZW58MXx8fHwxNzU3NTE1MDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        isSpecial: false,
        rating: 4.2,
        dietary: ["Vegan", "Gluten-Free"]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#0F52BA] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-white mb-4">Our Exquisite Menu</h1>
          <p className="text-[#F5F5DC] max-w-2xl mx-auto">
            Discover the rich flavors and authentic tastes that define our culinary excellence
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              variant={activeCategory === category.id ? "default" : "outline"}
              className={`px-6 py-3 rounded-2xl transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-[#F5F5DC] text-[#111111] hover:bg-[#FFD54F]'
                  : 'border-[#F5F5DC] text-[#F5F5DC] hover:bg-[#F5F5DC] hover:text-[#111111]'
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory as keyof typeof menuItems]?.map((item) => (
            <Card 
              key={item.id} 
              className="bg-[#111111] border-none shadow-xl hover:shadow-2xl transition-all duration-500 group hover:-translate-y-3 overflow-hidden relative"
            >
              <div className="relative">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent"></div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <div className="flex flex-col gap-2">
                    {item.dietary?.map((diet) => (
                      <Badge key={diet} className="bg-green-600 text-white text-xs">
                        <Leaf className="h-3 w-3 mr-1" />
                        {diet}
                      </Badge>
                    ))}
                  </div>
                  {item.isSpecial && (
                    <Badge className="bg-[#FFD54F] text-[#111111] flex items-center gap-1 shadow-lg">
                      <Crown className="h-3 w-3" />
                      Chef's Special
                    </Badge>
                  )}
                </div>

                {/* Rating overlay */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="h-3 w-3 text-[#FFD54F] fill-current" />
                  <span className="text-white text-sm">{item.rating}</span>
                </div>
              </div>
              
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-[#F5F5DC] mb-2 group-hover:text-[#FFD54F] transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-[#E5E7EB] text-sm leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t border-[#F5F5DC]/10">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-[#FFD54F]">${item.price}</span>
                    <span className="text-[#E5E7EB] text-sm">per serving</span>
                  </div>
                  <Button
                    onClick={() => onNavigate('booking')}
                    size="sm"
                    className="bg-[#F5F5DC] text-[#111111] hover:bg-[#FFD54F] hover:text-[#111111] rounded-xl px-6 py-2 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Order Now
                  </Button>
                </div>
              </CardContent>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F52BA]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </Card>
          ))}
        </div>

        {/* Featured Section */}
        <div className="mt-20 p-8 bg-[#111111] rounded-3xl border border-[#F5F5DC]/10">
          <div className="text-center mb-8">
            <Award className="h-12 w-12 text-[#FFD54F] mx-auto mb-4" />
            <h2 className="text-[#F5F5DC] mb-2">Chef's Recommendation</h2>
            <p className="text-[#E5E7EB] max-w-2xl mx-auto">
              Try our signature dishes that have won the hearts of food connoisseurs worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-center gap-6 p-6 bg-[#0F52BA]/10 rounded-2xl border border-[#F5F5DC]/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1668941603934-9a303a01858a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwYmlyeWFuaSUyMHRvcCUyMHZpZXd8ZW58MXx8fHwxNzU3NTE1NTA5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Emperor's Biryani"
                className="w-20 h-20 object-cover rounded-xl"
              />
              <div className="flex-1">
                <h4 className="text-[#F5F5DC] mb-1">Emperor's Biryani</h4>
                <p className="text-[#E5E7EB] text-sm mb-2">Our most celebrated dish</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#FFD54F] font-bold">$28</span>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="h-4 w-4 text-[#FFD54F] fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6 p-6 bg-[#0F52BA]/10 rounded-2xl border border-[#F5F5DC]/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1690915475901-6c08af925906?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWFuJTIwYnJlYWQlMjBpbmRpYW4lMjByZXN0YXVyYW50fGVufDF8fHx8MTc1NzUwMjYzM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fresh Naan Selection"
                className="w-20 h-20 object-cover rounded-xl"
              />
              <div className="flex-1">
                <h4 className="text-[#F5F5DC] mb-1">Fresh Naan Selection</h4>
                <p className="text-[#E5E7EB] text-sm mb-2">Baked fresh in our tandoor</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#FFD54F] font-bold">From $4</span>
                  <Badge className="bg-green-600 text-white text-xs">
                    <Leaf className="h-3 w-3 mr-1" />
                    Vegetarian
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-white mb-4">
            Ready to Experience These Flavors?
          </h2>
          <Button
            onClick={() => onNavigate('booking')}
            className="bg-[#F5F5DC] text-[#111111] hover:bg-[#FFD54F] hover:text-[#111111] px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Book Your Table
          </Button>
        </div>
      </div>
    </div>
  );
}