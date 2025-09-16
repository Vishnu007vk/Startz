import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { 
  Upload, 
  X, 
  Plus,
  Minus,
  DollarSign,
  Building2,
  MapPin,
  Users,
  Calendar,
  FileText,
  Image as ImageIcon,
  Check,
  ArrowLeft,
  ArrowRight,
  Info
} from 'lucide-react';

interface ListingCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (listing: any) => void;
  editingListing?: any;
}

const defaultImages = [
  "https://images.unsplash.com/photo-1666017525098-72805fae3017?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwc21hbGwlMjBidXNpbmVzc3xlbnwxfHx8fDE3NTgwMTE3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1568871391149-449702439177?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzdG9yZSUyMGJ1c2luZXNzfGVufDF8fHx8MTc1ODAxMTc1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1628017974725-18928e8e8211?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMG9mZmljZXxlbnwxfHx8fDE3NTgwMDE5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1724660581240-40c9b1400852?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYnVzaW5lc3MlMjBraXRjaGVufGVufDF8fHx8MTc1ODAxMTI0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
];

export function ListingCreator({ isOpen, onClose, onSave, editingListing }: ListingCreatorProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Basic Info
    name: editingListing?.name || '',
    industry: editingListing?.industry || '',
    location: editingListing?.location || '',
    yearEstablished: editingListing?.yearEstablished || '',
    description: editingListing?.description || '',
    
    // Financial Info
    price: editingListing?.price || '',
    revenue: editingListing?.revenue || '',
    profit: editingListing?.profit || '',
    employees: editingListing?.employees || '',
    growth: editingListing?.growth || '',
    
    // Assets
    assets: editingListing?.assets || [],
    
    // Images
    selectedImage: editingListing?.image || defaultImages[0],
    
    // Additional Details
    reasonForSale: editingListing?.reasonForSale || '',
    transitionSupport: editingListing?.transitionSupport || '',
    featured: editingListing?.featured || false,
    
    // Legal & Compliance
    hasLegalIssues: false,
    hasDebts: false,
    hasContracts: true,
    hasIP: false
  });

  const steps = [
    { title: 'Basic Information', icon: Building2 },
    { title: 'Financial Details', icon: DollarSign },
    { title: 'Assets & Images', icon: ImageIcon },
    { title: 'Additional Details', icon: FileText },
    { title: 'Review & Publish', icon: Check }
  ];

  const industries = [
    'Technology', 'Food & Beverage', 'Manufacturing', 'Retail', 
    'Services', 'Healthcare', 'Real Estate', 'Education', 
    'Finance', 'Transportation', 'Entertainment', 'Agriculture'
  ];

  const [newAsset, setNewAsset] = useState('');

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addAsset = () => {
    if (newAsset.trim() && !formData.assets.includes(newAsset.trim())) {
      setFormData(prev => ({
        ...prev,
        assets: [...prev.assets, newAsset.trim()]
      }));
      setNewAsset('');
    }
  };

  const removeAsset = (asset: string) => {
    setFormData(prev => ({
      ...prev,
      assets: prev.assets.filter(a => a !== asset)
    }));
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 0:
        return formData.name && formData.industry && formData.location;
      case 1:
        return formData.price && formData.revenue;
      case 2:
        return true; // Optional step
      case 3:
        return formData.reasonForSale;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSave = () => {
    if (!validateStep(currentStep)) {
      toast.error('Please complete all required fields');
      return;
    }

    const listing = {
      id: editingListing?.id || Date.now(),
      ...formData,
      price: Number(formData.price),
      revenue: Number(formData.revenue),
      profit: Number(formData.profit) || 0,
      employees: Number(formData.employees) || 0,
      yearEstablished: Number(formData.yearEstablished),
      image: formData.selectedImage,
      financials: {
        revenue: Number(formData.revenue),
        profit: Number(formData.profit) || 0,
        expenses: Number(formData.revenue) - Number(formData.profit || 0)
      },
      seller: "Current User", // This would come from auth context
      datePosted: editingListing?.datePosted || new Date().toISOString(),
      status: 'active',
      views: editingListing?.views || 0,
      inquiries: editingListing?.inquiries || 0
    };

    onSave(listing);
    toast.success(editingListing ? 'Listing updated successfully!' : 'Listing created successfully!');
    onClose();
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Building2 className="h-5 w-5 mr-2" />
            {editingListing ? 'Edit Business Listing' : 'Create New Business Listing'}
          </DialogTitle>
          <DialogDescription>
            {editingListing 
              ? 'Update your business listing information and settings.' 
              : 'Create a comprehensive listing for your business with detailed information to attract potential buyers.'
            }
          </DialogDescription>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        {/* Step Navigation */}
        <div className="flex justify-between mb-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            
            return (
              <div
                key={index}
                className={`flex flex-col items-center space-y-1 ${
                  isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isActive ? 'bg-blue-100' : isCompleted ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                </div>
                <span className="text-xs text-center max-w-20">{step.title}</span>
              </div>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="space-y-6">
          {currentStep === 0 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Business Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter business name"
                  />
                </div>
                <div>
                  <Label htmlFor="industry">Industry *</Label>
                  <Select value={formData.industry} onValueChange={(value) => handleInputChange('industry', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map(industry => (
                        <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder="City, State"
                  />
                </div>
                <div>
                  <Label htmlFor="yearEstablished">Year Established</Label>
                  <Input
                    id="yearEstablished"
                    type="number"
                    value={formData.yearEstablished}
                    onChange={(e) => handleInputChange('yearEstablished', e.target.value)}
                    placeholder="e.g., 2020"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="description">Business Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe your business, its unique value proposition, target market, and key strengths..."
                  rows={4}
                />
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Asking Price * ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="revenue">Annual Revenue * ($)</Label>
                  <Input
                    id="revenue"
                    type="number"
                    value={formData.revenue}
                    onChange={(e) => handleInputChange('revenue', e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="profit">Net Profit ($)</Label>
                  <Input
                    id="profit"
                    type="number"
                    value={formData.profit}
                    onChange={(e) => handleInputChange('profit', e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="employees">Number of Employees</Label>
                  <Input
                    id="employees"
                    type="number"
                    value={formData.employees}
                    onChange={(e) => handleInputChange('employees', e.target.value)}
                    placeholder="0"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="growth">Growth Rate (%)</Label>
                  <Input
                    id="growth"
                    value={formData.growth}
                    onChange={(e) => handleInputChange('growth', e.target.value)}
                    placeholder="e.g., +15%"
                  />
                </div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-900 font-medium">Financial Information</p>
                    <p className="text-sm text-blue-700">
                      Accurate financial data helps attract serious buyers. Consider having your books reviewed by an accountant.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              {/* Image Selection */}
              <div>
                <Label>Business Image</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                  {defaultImages.map((image, index) => (
                    <div
                      key={index}
                      onClick={() => handleInputChange('selectedImage', image)}
                      className={`relative cursor-pointer rounded-lg overflow-hidden border-2 ${
                        formData.selectedImage === image ? 'border-blue-500' : 'border-gray-200'
                      }`}
                    >
                      <ImageWithFallback
                        src={image}
                        alt={`Option ${index + 1}`}
                        className="w-full h-20 object-cover"
                      />
                      {formData.selectedImage === image && (
                        <div className="absolute top-1 right-1">
                          <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Assets */}
              <div>
                <Label>Included Assets</Label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      value={newAsset}
                      onChange={(e) => setNewAsset(e.target.value)}
                      placeholder="Add an asset (e.g., Equipment, Inventory, Lease)"
                      onKeyPress={(e) => e.key === 'Enter' && addAsset()}
                    />
                    <Button type="button" onClick={addAsset} disabled={!newAsset.trim()}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {formData.assets.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {formData.assets.map((asset, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          {asset}
                          <button
                            type="button"
                            onClick={() => removeAsset(asset)}
                            className="text-gray-500 hover:text-red-500"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="reasonForSale">Reason for Sale *</Label>
                <Textarea
                  id="reasonForSale"
                  value={formData.reasonForSale}
                  onChange={(e) => handleInputChange('reasonForSale', e.target.value)}
                  placeholder="Why are you selling this business?"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="transitionSupport">Transition Support</Label>
                <Textarea
                  id="transitionSupport"
                  value={formData.transitionSupport}
                  onChange={(e) => handleInputChange('transitionSupport', e.target.value)}
                  placeholder="What support will you provide to help the new owner transition?"
                  rows={3}
                />
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <Label>Legal & Compliance (Optional)</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasContracts"
                      checked={formData.hasContracts}
                      onCheckedChange={(checked) => handleInputChange('hasContracts', checked)}
                    />
                    <Label htmlFor="hasContracts" className="text-sm">Business has active contracts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasIP"
                      checked={formData.hasIP}
                      onCheckedChange={(checked) => handleInputChange('hasIP', checked)}
                    />
                    <Label htmlFor="hasIP" className="text-sm">Includes intellectual property</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasDebts"
                      checked={formData.hasDebts}
                      onCheckedChange={(checked) => handleInputChange('hasDebts', checked)}
                    />
                    <Label htmlFor="hasDebts" className="text-sm">Business has outstanding debts</Label>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(checked) => handleInputChange('featured', checked)}
                />
                <Label htmlFor="featured" className="text-sm">
                  Make this a featured listing (+$100 fee)
                </Label>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Listing Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <ImageWithFallback
                        src={formData.selectedImage}
                        alt={formData.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-xl font-semibold">{formData.name}</h3>
                        <Badge>{formData.industry}</Badge>
                        {formData.featured && (
                          <Badge variant="secondary" className="ml-2 bg-yellow-100 text-yellow-800">
                            Featured
                          </Badge>
                        )}
                      </div>
                      <div className="space-y-2 text-sm">
                        <p><MapPin className="h-4 w-4 inline mr-1" />{formData.location}</p>
                        <p><DollarSign className="h-4 w-4 inline mr-1" />
                          Asking: ${Number(formData.price).toLocaleString()}
                        </p>
                        <p><DollarSign className="h-4 w-4 inline mr-1" />
                          Revenue: ${Number(formData.revenue).toLocaleString()}
                        </p>
                        {formData.employees && (
                          <p><Users className="h-4 w-4 inline mr-1" />{formData.employees} employees</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-gray-700">{formData.description}</p>
                  </div>
                  {formData.assets.length > 0 && (
                    <div className="mt-4">
                      <Label>Included Assets:</Label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {formData.assets.map((asset, index) => (
                          <Badge key={index} variant="outline">{asset}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            {currentStep === steps.length - 1 ? (
              <Button onClick={handleSave}>
                {editingListing ? 'Update Listing' : 'Publish Listing'}
              </Button>
            ) : (
              <Button onClick={nextStep}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}