import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ListingCreator } from './listing-creator';
import { ListingAnalytics } from './listing-analytics';
import { toast } from 'sonner@2.0.3';
import { 
  Heart, 
  Plus, 
  Eye, 
  MessageCircle, 
  TrendingUp, 
  DollarSign,
  Users,
  MapPin,
  Calendar,
  Settings,
  Upload,
  BarChart3,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Edit,
  Trash2,
  MoreVertical,
  Star,
  Archive
} from 'lucide-react';

interface UserDashboardProps {
  user: any;
  companies: any[];
  onViewCompany: (company: any) => void;
  onUpdateUser: (user: any) => void;
  onAddListing: (listing: any) => void;
}

export function UserDashboard({ user, companies, onViewCompany, onUpdateUser, onAddListing }: UserDashboardProps) {
  const [showListingCreator, setShowListingCreator] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [selectedListingForAnalytics, setSelectedListingForAnalytics] = useState(null);
  const [userListings, setUserListings] = useState([
    {
      id: 101,
      name: "Digital Marketing Agency",
      industry: "Marketing",
      location: "New York, NY",
      price: 850000,
      revenue: 650000,
      employees: 12,
      description: "Full-service digital marketing agency with established client base and recurring revenue model.",
      image: "https://images.unsplash.com/photo-1666017525098-72805fae3017?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwc21hbGwlMjBidXNpbmVzc3xlbnwxfHx8fDE3NTgwMTE3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "active",
      views: 45,
      inquiries: 8,
      datePosted: "2024-01-15",
      yearEstablished: 2020,
      growth: "+25%",
      featured: false,
      assets: ["Client contracts", "Office equipment", "Software licenses", "Brand assets"],
      financials: {
        revenue: 650000,
        profit: 130000,
        expenses: 520000
      },
      seller: user.name
    },
    {
      id: 102,
      name: "Local Coffee Chain",
      industry: "Food & Beverage",
      location: "Seattle, WA",
      price: 1200000,
      revenue: 890000,
      employees: 25,
      description: "Successful coffee chain with 3 locations in prime areas. Established brand with loyal customer base.",
      image: "https://images.unsplash.com/photo-1568871391149-449702439177?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzdG9yZSUyMGJ1c2luZXNzfGVufDF8fHx8MTc1ODAxMTc1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "pending",
      views: 23,
      inquiries: 3,
      datePosted: "2024-01-10",
      yearEstablished: 2018,
      growth: "+18%",
      featured: true,
      assets: ["3 retail locations", "Equipment", "Inventory", "Brand & recipes"],
      financials: {
        revenue: 890000,
        profit: 178000,
        expenses: 712000
      },
      seller: user.name
    }
  ]);

  const watchedCompanies = companies.filter(company => 
    user.watchlist?.includes(company.id)
  );

  const mockMessages = [
    {
      id: 1,
      from: "Sarah Wilson",
      subject: "Interest in TechFlow Solutions",
      message: "I'd like to discuss the details of this acquisition...",
      date: "2024-01-16",
      read: false
    },
    {
      id: 2,
      from: "Michael Chen",
      subject: "Offer for Green Valley Restaurant",
      message: "I'm prepared to make an offer at asking price...",
      date: "2024-01-15",
      read: true
    }
  ];

  const mockOffers = [
    {
      id: 1,
      company: "TechFlow Solutions",
      buyer: "Sarah Wilson",
      amount: 2300000,
      status: "pending",
      date: "2024-01-16"
    },
    {
      id: 2,
      company: "Digital Marketing Agency",
      buyer: "James Rodriguez",
      amount: 800000,
      status: "accepted",
      date: "2024-01-14"
    }
  ];

  const handleSaveListing = (listing: any) => {
    if (editingListing) {
      // Update existing listing
      setUserListings(prev => prev.map(l => l.id === listing.id ? listing : l));
      setEditingListing(null);
    } else {
      // Add new listing
      setUserListings(prev => [...prev, listing]);
      onAddListing(listing);
    }
    setShowListingCreator(false);
  };

  const handleEditListing = (listing: any) => {
    setEditingListing(listing);
    setShowListingCreator(true);
  };

  const handleDeleteListing = (listingId: number) => {
    setUserListings(prev => prev.filter(l => l.id !== listingId));
    toast.success('Listing deleted successfully');
  };

  const handleToggleListingStatus = (listingId: number) => {
    setUserListings(prev => prev.map(l => 
      l.id === listingId 
        ? { ...l, status: l.status === 'active' ? 'paused' : 'active' }
        : l
    ));
    toast.success('Listing status updated');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'sold': return 'bg-blue-100 text-blue-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'rejected': return <XCircle className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user.name}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button onClick={() => setShowListingCreator(true)}>
            <Plus className="h-4 w-4 mr-2" />
            List Business
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Watchlist</p>
                <p className="text-2xl font-bold">{watchedCompanies.length}</p>
              </div>
              <Heart className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">My Listings</p>
                <p className="text-2xl font-bold">{userListings.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Messages</p>
                <p className="text-2xl font-bold">{mockMessages.length}</p>
              </div>
              <MessageCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Offers</p>
                <p className="text-2xl font-bold">{mockOffers.length}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="watchlist" className="w-full">
        <TabsList>
          <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
          <TabsTrigger value="listings">My Listings</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="offers">Offers</TabsTrigger>
        </TabsList>

        <TabsContent value="watchlist" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Watched Companies</CardTitle>
            </CardHeader>
            <CardContent>
              {watchedCompanies.length === 0 ? (
                <div className="text-center py-8">
                  <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No companies in your watchlist yet.</p>
                  <p className="text-sm text-gray-400">Browse the marketplace to add companies to watch.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {watchedCompanies.map(company => (
                    <div key={company.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <ImageWithFallback
                          src={company.image}
                          alt={company.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="font-medium">{company.name}</h3>
                          <p className="text-sm text-gray-500">{company.industry} • {company.location}</p>
                          <p className="text-lg font-bold text-green-600">
                            ${company.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <Button onClick={() => onViewCompany(company)}>
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="listings" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>My Business Listings</CardTitle>
                <Button onClick={() => setShowListingCreator(true)} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Listing
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {userListings.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 mb-2">No listings yet</p>
                  <p className="text-sm text-gray-400 mb-4">Create your first business listing to start selling.</p>
                  <Button onClick={() => setShowListingCreator(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Create First Listing
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {userListings.map(listing => (
                    <Card key={listing.id} className="border-0 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start space-x-4">
                            <ImageWithFallback
                              src={listing.image}
                              alt={listing.name}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <h3 className="font-medium">{listing.name}</h3>
                                {listing.featured && (
                                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                                    <Star className="h-3 w-3 mr-1" />
                                    Featured
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>{listing.industry}</span>
                                <span>•</span>
                                <span>{listing.location}</span>
                              </div>
                              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                {listing.description}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={getStatusColor(listing.status)}>
                              {getStatusIcon(listing.status)}
                              <span className="ml-1 capitalize">{listing.status}</span>
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm mb-4">
                          <div>
                            <span className="text-gray-500">Price:</span>
                            <div className="font-medium text-green-600">
                              ${listing.price.toLocaleString()}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500">Revenue:</span>
                            <div className="font-medium">
                              ${listing.revenue.toLocaleString()}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500">Views:</span>
                            <div className="font-medium">{listing.views}</div>
                          </div>
                          <div>
                            <span className="text-gray-500">Inquiries:</span>
                            <div className="font-medium">{listing.inquiries}</div>
                          </div>
                          <div>
                            <span className="text-gray-500">Posted:</span>
                            <div className="font-medium">
                              {new Date(listing.datePosted).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" onClick={() => onViewCompany(listing)}>
                              <Eye className="h-4 w-4 mr-2" />
                              Preview
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleEditListing(listing)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => setSelectedListingForAnalytics(listing)}
                            >
                              <BarChart3 className="h-4 w-4 mr-2" />
                              Analytics
                            </Button>
                          </div>
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleToggleListingStatus(listing.id)}
                            >
                              {listing.status === 'active' ? (
                                <>
                                  <Archive className="h-4 w-4 mr-2" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Activate
                                </>
                              )}
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleDeleteListing(listing.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Listing Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              {userListings.length === 0 ? (
                <div className="text-center py-8">
                  <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No listings to analyze</p>
                  <p className="text-sm text-gray-400">Create a listing to see performance analytics.</p>
                </div>
              ) : selectedListingForAnalytics ? (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-medium">{selectedListingForAnalytics.name}</h3>
                      <p className="text-sm text-gray-500">{selectedListingForAnalytics.industry} • {selectedListingForAnalytics.location}</p>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedListingForAnalytics(null)}
                    >
                      Back to Overview
                    </Button>
                  </div>
                  <ListingAnalytics listing={selectedListingForAnalytics} />
                </div>
              ) : (
                <div>
                  <p className="text-sm text-gray-600 mb-4">
                    Select a listing to view detailed analytics and performance metrics.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userListings.map(listing => (
                      <Card 
                        key={listing.id} 
                        className="cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => setSelectedListingForAnalytics(listing)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3 mb-3">
                            <ImageWithFallback
                              src={listing.image}
                              alt={listing.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium">{listing.name}</h4>
                              <p className="text-sm text-gray-500">{listing.industry}</p>
                            </div>
                            <Badge className={getStatusColor(listing.status)}>
                              {listing.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-center text-sm">
                            <div>
                              <p className="font-medium">{listing.views}</p>
                              <p className="text-gray-500">Views</p>
                            </div>
                            <div>
                              <p className="font-medium">{listing.inquiries}</p>
                              <p className="text-gray-500">Inquiries</p>
                            </div>
                            <div>
                              <p className="font-medium">
                                {listing.views > 0 ? ((listing.inquiries / listing.views) * 100).toFixed(1) : 0}%
                              </p>
                              <p className="text-gray-500">Conversion</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Messages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMessages.map(message => (
                  <div key={message.id} className={`p-4 border rounded-lg ${!message.read ? 'bg-blue-50 border-blue-200' : ''}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{message.from}</span>
                        {!message.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      </div>
                      <span className="text-sm text-gray-500">{new Date(message.date).toLocaleDateString()}</span>
                    </div>
                    <h4 className="font-medium mb-1">{message.subject}</h4>
                    <p className="text-sm text-gray-600 line-clamp-2">{message.message}</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Reply
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="offers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Offers & Negotiations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOffers.map(offer => (
                  <div key={offer.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-medium">{offer.company}</h3>
                        <p className="text-sm text-gray-500">From: {offer.buyer}</p>
                      </div>
                      <Badge className={getStatusColor(offer.status)}>
                        {getStatusIcon(offer.status)}
                        <span className="ml-1 capitalize">{offer.status}</span>
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-green-600">
                          ${offer.amount.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-500 ml-2">
                          {new Date(offer.date).toLocaleDateString()}
                        </span>
                      </div>
                      {offer.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            Counter
                          </Button>
                          <Button size="sm">
                            Accept
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Listing Creator Modal */}
      <ListingCreator
        isOpen={showListingCreator}
        onClose={() => {
          setShowListingCreator(false);
          setEditingListing(null);
        }}
        onSave={handleSaveListing}
        editingListing={editingListing}
      />
    </div>
  );
}