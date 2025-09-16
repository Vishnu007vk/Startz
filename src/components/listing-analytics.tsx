import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Eye, 
  MessageCircle, 
  Heart, 
  TrendingUp, 
  Users, 
  Calendar,
  DollarSign,
  BarChart3
} from 'lucide-react';

interface ListingAnalyticsProps {
  listing: any;
}

export function ListingAnalytics({ listing }: ListingAnalyticsProps) {
  const viewsThisWeek = Math.floor(listing.views * 0.3);
  const inquiriesThisWeek = Math.floor(listing.inquiries * 0.4);
  const avgDaysOnMarket = 45;
  const daysListed = Math.floor((new Date().getTime() - new Date(listing.datePosted).getTime()) / (1000 * 60 * 60 * 24));
  const progressOnMarket = Math.min((daysListed / avgDaysOnMarket) * 100, 100);

  const performanceMetrics = [
    {
      label: 'Total Views',
      value: listing.views,
      change: `+${viewsThisWeek} this week`,
      changeType: 'positive',
      icon: Eye
    },
    {
      label: 'Inquiries',
      value: listing.inquiries,
      change: `+${inquiriesThisWeek} this week`,
      changeType: 'positive',
      icon: MessageCircle
    },
    {
      label: 'Conversion Rate',
      value: `${((listing.inquiries / listing.views) * 100).toFixed(1)}%`,
      change: 'Industry avg: 12%',
      changeType: listing.inquiries / listing.views > 0.12 ? 'positive' : 'neutral',
      icon: TrendingUp
    },
    {
      label: 'Days Listed',
      value: daysListed,
      change: `Avg market: ${avgDaysOnMarket} days`,
      changeType: daysListed < avgDaysOnMarket ? 'positive' : 'neutral',
      icon: Calendar
    }
  ];

  const marketInsights = [
    {
      title: 'Price Competitiveness',
      status: 'Good',
      description: 'Your asking price is competitive with similar businesses',
      color: 'green'
    },
    {
      title: 'Market Interest',
      status: 'High',
      description: 'Above average views for your industry sector',
      color: 'green'
    },
    {
      title: 'Listing Quality',
      status: 'Excellent',
      description: 'Your listing has all recommended information',
      color: 'green'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className="h-5 w-5 text-gray-500" />
                  <Badge 
                    variant="outline" 
                    className={
                      metric.changeType === 'positive' 
                        ? 'text-green-700 border-green-200' 
                        : 'text-gray-700 border-gray-200'
                    }
                  >
                    {metric.changeType === 'positive' ? '↗' : '→'}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <p className="text-xs text-gray-600">{metric.label}</p>
                  <p className={`text-xs ${
                    metric.changeType === 'positive' ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {metric.change}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Market Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Market Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Days on Market</span>
              <span>{daysListed} / {avgDaysOnMarket} days (avg)</span>
            </div>
            <Progress value={progressOnMarket} className="w-full" />
            <p className="text-sm text-gray-600">
              {daysListed < avgDaysOnMarket 
                ? `${avgDaysOnMarket - daysListed} days under market average` 
                : daysListed === avgDaysOnMarket 
                ? 'At market average timeline'
                : `${daysListed - avgDaysOnMarket} days over market average`
              }
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Market Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Market Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {marketInsights.map((insight, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-3 h-3 rounded-full mt-1 ${
                  insight.color === 'green' ? 'bg-green-500' : 'bg-yellow-500'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-sm">{insight.title}</h4>
                    <Badge 
                      variant="outline" 
                      className={
                        insight.color === 'green' 
                          ? 'text-green-700 border-green-200' 
                          : 'text-yellow-700 border-yellow-200'
                      }
                    >
                      {insight.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <span className="text-gray-600">2 hours ago</span>
              <span>New inquiry from potential buyer</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-gray-600">1 day ago</span>
              <span>Listing viewed 8 times</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <span className="text-gray-600">2 days ago</span>
              <span>Added to 3 watchlists</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-orange-500 rounded-full" />
              <span className="text-gray-600">3 days ago</span>
              <span>Featured listing status activated</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-sm text-blue-900 mb-1">Optimize Your Listing</h4>
              <p className="text-sm text-blue-700">
                Add more financial details to increase buyer confidence and inquiries.
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-medium text-sm text-green-900 mb-1">Great Performance</h4>
              <p className="text-sm text-green-700">
                Your listing is performing well! Consider promoting it to featured status.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}