import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { 
  MapPin, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Calendar,
  Building2,
  MessageCircle,
  Heart,
  X,
  Star,
  FileText,
  BarChart3,
  Shield
} from 'lucide-react';

interface CompanyDetailProps {
  company: any;
  onClose: () => void;
  onToggleWatchlist: (companyId: number) => void;
  isWatched: boolean;
  isAuthenticated: boolean;
  currentUser: any;
  onAuthRequired: () => void;
}

export function CompanyDetail({ 
  company, 
  onClose, 
  onToggleWatchlist, 
  isWatched, 
  isAuthenticated,
  currentUser,
  onAuthRequired
}: CompanyDetailProps) {
  const [message, setMessage] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);

  const formatPrice = (price: number) => {
    return `$${price.toLocaleString()}`;
  };

  const handleContactSeller = () => {
    if (!isAuthenticated) {
      onAuthRequired();
      return;
    }
    setShowContactForm(true);
  };

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast.error('Please enter a message');
      return;
    }
    
    // Simulate sending message
    toast.success('Message sent to seller!');
    setMessage('');
    setShowContactForm(false);
  };

  const handleMakeOffer = () => {
    if (!isAuthenticated) {
      onAuthRequired();
      return;
    }
    toast.success('Offer submission form would open here');
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl mb-2">{company.name}</DialogTitle>
              <DialogDescription className="mb-2">
                {company.industry} business in {company.location} • Asking {`${company.price.toLocaleString()}`}
              </DialogDescription>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{company.industry}</Badge>
                {company.featured && (
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    <Star className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleWatchlist(company.id)}
                className={isWatched ? 'text-red-500 border-red-200' : ''}
              >
                <Heart className={`h-4 w-4 mr-2 ${isWatched ? 'fill-current' : ''}`} />
                {isWatched ? 'Watching' : 'Watch'}
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="relative h-64 rounded-lg overflow-hidden mb-6">
              <ImageWithFallback
                src={company.image}
                alt={company.name}
                className="w-full h-full object-cover"
              />
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="financials">Financials</TabsTrigger>
                <TabsTrigger value="assets">Assets</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-5 w-5 mr-2" />
                      Business Description
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">
                      {company.description}
                    </p>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">Location</span>
                        </div>
                        <span className="font-medium">{company.location}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">Established</span>
                        </div>
                        <span className="font-medium">{company.yearEstablished}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Users className="h-5 w-5 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">Employees</span>
                        </div>
                        <span className="font-medium">{company.employees}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                          <span className="text-sm text-gray-600">Growth</span>
                        </div>
                        <span className="font-medium text-green-600">{company.growth}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="financials" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Financial Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {formatPrice(company.financials.revenue)}
                        </div>
                        <div className="text-sm text-gray-600">Annual Revenue</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {formatPrice(company.financials.profit)}
                        </div>
                        <div className="text-sm text-gray-600">Net Profit</div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">
                          {formatPrice(company.financials.expenses)}
                        </div>
                        <div className="text-sm text-gray-600">Operating Expenses</div>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">
                        <Shield className="h-4 w-4 inline mr-1" />
                        Financial records have been verified by our due diligence team.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="assets" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building2 className="h-5 w-5 mr-2" />
                      Included Assets
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {company.assets.map((asset: string, index: number) => (
                        <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          <span>{asset}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="details" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Additional Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Seller</label>
                        <p className="text-gray-900">{company.seller}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Reason for Sale</label>
                        <p className="text-gray-600">Owner looking to retire and focus on other ventures.</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Transition Support</label>
                        <p className="text-gray-600">3-month transition period included with training and support.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-center">
                  <DollarSign className="h-5 w-5 inline mr-1" />
                  Asking Price
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {formatPrice(company.price)}
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Multiple: {(company.price / company.financials.revenue).toFixed(1)}x revenue
                  </p>
                  <div className="space-y-2">
                    <Button onClick={handleMakeOffer} className="w-full">
                      Make an Offer
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={handleContactSeller}
                      className="w-full"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Contact Seller
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Form */}
            {showContactForm && (
              <Card>
                <CardHeader>
                  <CardTitle>Send Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Write your message to the seller..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                    />
                    <div className="flex gap-2">
                      <Button onClick={handleSendMessage} size="sm">
                        Send
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setShowContactForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Industry</span>
                    <span className="text-sm font-medium">{company.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Revenue</span>
                    <span className="text-sm font-medium">{formatPrice(company.revenue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Employees</span>
                    <span className="text-sm font-medium">{company.employees}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Growth Rate</span>
                    <span className="text-sm font-medium text-green-600">{company.growth}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}