import React, { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Textarea } from './components/ui/textarea';
import { toast } from 'sonner@2.0.3';
import { 
  Search, 
  Building2, 
  MapPin, 
  DollarSign, 
  Users, 
  TrendingUp, 
  MessageCircle, 
  User, 
  LogOut,
  Plus,
  Filter,
  Star,
  Calendar,
  Eye,
  Heart,
  ArrowRight
} from 'lucide-react';
import { CompanyCard } from './components/company-card';
import { CompanyDetail } from './components/company-detail';
import { UserDashboard } from './components/user-dashboard';
import { AuthModal } from './components/auth-modal';
import { MessageCenter } from './components/message-center';

// Mock data
const mockCompanies = [
  {
    id: 1,
    name: "TechFlow Solutions",
    industry: "Technology",
    location: "San Francisco, CA",
    price: 2500000,
    revenue: 1800000,
    employees: 25,
    description: "Leading SaaS platform for workflow automation with 500+ enterprise clients.",
    image: "https://images.unsplash.com/photo-1628017974725-18928e8e8211?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMG9mZmljZXxlbnwxfHx8fDE3NTgwMDE5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    yearEstablished: 2019,
    growth: "+35%",
    seller: "John Smith",
    featured: true,
    assets: ["Office lease", "Equipment", "IP portfolio", "Client contracts"],
    financials: {
      revenue: 1800000,
      profit: 450000,
      expenses: 1350000
    }
  },
  {
    id: 2,
    name: "Green Valley Restaurant",
    industry: "Food & Beverage",
    location: "Portland, OR",
    price: 750000,
    revenue: 980000,
    employees: 18,
    description: "Established farm-to-table restaurant with loyal customer base and prime location.",
    image: "https://images.unsplash.com/photo-1724660581240-40c9b1400852?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYnVzaW5lc3MlMjBraXRjaGVufGVufDF8fHx8MTc1ODAxMTI0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    yearEstablished: 2016,
    growth: "+12%",
    seller: "Maria Garcia",
    featured: false,
    assets: ["Restaurant space", "Kitchen equipment", "Brand & recipes", "Liquor license"],
    financials: {
      revenue: 980000,
      profit: 147000,
      expenses: 833000
    }
  },
  {
    id: 3,
    name: "Precision Manufacturing Co",
    industry: "Manufacturing",
    location: "Detroit, MI",
    price: 4200000,
    revenue: 3500000,
    employees: 42,
    description: "Specialized automotive parts manufacturer with long-term contracts and modern facility.",
    image: "https://images.unsplash.com/photo-1757578097654-fdae0f7cf008?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW51ZmFjdHVyaW5nJTIwZmFjaWxpdHklMjBpbmR1c3RyaWFsfGVufDF8fHx8MTc1ODAxMTI1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    yearEstablished: 2012,
    growth: "+8%",
    seller: "Robert Johnson",
    featured: true,
    assets: ["Manufacturing facility", "Machinery", "Inventory", "Client contracts"],
    financials: {
      revenue: 3500000,
      profit: 525000,
      expenses: 2975000
    }
  },
  {
    id: 4,
    name: "UrbanSpace Properties",
    industry: "Real Estate",
    location: "Austin, TX",
    price: 1850000,
    revenue: 1200000,
    employees: 12,
    description: "Commercial real estate management company with portfolio of 15 properties.",
    image: "https://images.unsplash.com/photo-1674981208693-de5a9c4c4f44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTc5ODk1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    yearEstablished: 2018,
    growth: "+22%",
    seller: "Sarah Wilson",
    featured: false,
    assets: ["Property portfolio", "Management contracts", "Office space", "Equipment"],
    financials: {
      revenue: 1200000,
      profit: 240000,
      expenses: 960000
    }
  }
];

const mockUser = {
  id: 1,
  name: "Alex Thompson",
  email: "alex@example.com",
  type: "buyer", // or "seller"
  avatar: null,
  watchlist: [1, 3],
  listings: []
};

export default function App() {
  const [currentView, setCurrentView] = useState('marketplace');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [companies, setCompanies] = useState(mockCompanies);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [userListings, setUserListings] = useState([]);

  useEffect(() => {
    // Simulate checking for existing auth
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  // Combine marketplace companies with user-created listings
  const allCompanies = [...companies, ...userListings.filter(listing => listing.status === 'active')];
  
  const filteredCompanies = allCompanies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === 'all' || company.industry === selectedIndustry;
    let matchesPrice = true;
    
    if (priceRange !== 'all') {
      const price = company.price;
      switch (priceRange) {
        case 'under-1m': matchesPrice = price < 1000000; break;
        case '1m-3m': matchesPrice = price >= 1000000 && price <= 3000000; break;
        case 'over-3m': matchesPrice = price > 3000000; break;
      }
    }
    
    return matchesSearch && matchesIndustry && matchesPrice;
  });

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setShowAuthModal(false);
    toast.success('Successfully logged in!');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
    setCurrentView('marketplace');
    toast.success('Successfully logged out!');
  };

  const toggleWatchlist = (companyId) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    const updatedUser = { ...currentUser };
    if (updatedUser.watchlist.includes(companyId)) {
      updatedUser.watchlist = updatedUser.watchlist.filter(id => id !== companyId);
      toast.success('Removed from watchlist');
    } else {
      updatedUser.watchlist.push(companyId);
      toast.success('Added to watchlist');
    }
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  };

  const handleUpdateUser = (userData) => {
    setCurrentUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const handleAddListing = (listing) => {
    setUserListings(prev => [...prev, listing]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Building2 className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">BizMarket</span>
              </div>
              <nav className="hidden md:flex space-x-6">
                <button
                  onClick={() => setCurrentView('marketplace')}
                  className={`px-3 py-2 rounded-md ${currentView === 'marketplace' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  Marketplace
                </button>
                {isAuthenticated && (
                  <>
                    <button
                      onClick={() => setCurrentView('dashboard')}
                      className={`px-3 py-2 rounded-md ${currentView === 'dashboard' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => setCurrentView('messages')}
                      className={`px-3 py-2 rounded-md ${currentView === 'messages' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      Messages
                    </button>
                  </>
                )}
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={currentUser?.avatar} />
                    <AvatarFallback>{currentUser?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:block text-sm text-gray-700">{currentUser?.name}</span>
                  <Button variant="ghost" size="sm" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button onClick={() => setShowAuthModal(true)}>
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'marketplace' && (
          <div>
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Buy & Sell Businesses with Confidence
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Connect with serious buyers and sellers in our curated marketplace. 
                Find your next investment opportunity or sell your business to the right buyer.
              </p>
            </div>

            {/* Search and Filters */}
            <div className="mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          placeholder="Search businesses by name or description..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                      <SelectTrigger className="w-full md:w-48">
                        <SelectValue placeholder="Industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Industries</SelectItem>
                        <SelectItem value="Technology">Technology</SelectItem>
                        <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                        <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="Real Estate">Real Estate</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={priceRange} onValueChange={setPriceRange}>
                      <SelectTrigger className="w-full md:w-48">
                        <SelectValue placeholder="Price Range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Prices</SelectItem>
                        <SelectItem value="under-1m">Under $1M</SelectItem>
                        <SelectItem value="1m-3m">$1M - $3M</SelectItem>
                        <SelectItem value="over-3m">Over $3M</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Featured Listings */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Featured Listings</h2>
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  <Star className="h-3 w-3 mr-1" />
                  Featured
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCompanies.filter(c => c.featured).map(company => (
                  <CompanyCard
                    key={company.id}
                    company={company}
                    onSelect={setSelectedCompany}
                    onToggleWatchlist={toggleWatchlist}
                    isWatched={currentUser?.watchlist?.includes(company.id)}
                    isAuthenticated={isAuthenticated}
                  />
                ))}
              </div>
            </div>

            {/* All Listings */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">All Listings</h2>
                <div className="text-sm text-gray-500">
                  {filteredCompanies.length} businesses found
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCompanies.map(company => (
                  <CompanyCard
                    key={company.id}
                    company={company}
                    onSelect={setSelectedCompany}
                    onToggleWatchlist={toggleWatchlist}
                    isWatched={currentUser?.watchlist?.includes(company.id)}
                    isAuthenticated={isAuthenticated}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {currentView === 'dashboard' && isAuthenticated && (
          <UserDashboard 
            user={currentUser} 
            companies={allCompanies}
            onViewCompany={setSelectedCompany}
            onUpdateUser={handleUpdateUser}
            onAddListing={handleAddListing}
          />
        )}

        {currentView === 'messages' && isAuthenticated && (
          <MessageCenter user={currentUser} />
        )}
      </main>

      {/* Company Detail Modal */}
      {selectedCompany && (
        <CompanyDetail
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
          onToggleWatchlist={toggleWatchlist}
          isWatched={currentUser?.watchlist?.includes(selectedCompany.id)}
          isAuthenticated={isAuthenticated}
          currentUser={currentUser}
          onAuthRequired={() => setShowAuthModal(true)}
        />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}