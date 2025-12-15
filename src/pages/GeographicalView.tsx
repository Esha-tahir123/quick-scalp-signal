import { Layout } from '@/components/Layout';
import { MapPin, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const regions = [
  { name: 'East Asia', countries: ['Japan', 'China', 'South Korea', 'Taiwan'], signals: 234 },
  { name: 'Southeast Asia', countries: ['Singapore', 'Thailand', 'Vietnam', 'Indonesia'], signals: 156 },
  { name: 'South Asia', countries: ['India', 'Bangladesh', 'Sri Lanka'], signals: 89 },
  { name: 'Oceania', countries: ['Australia', 'New Zealand'], signals: 112 },
];

const GeographicalView = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Geographical View</h1>
          <p className="text-muted-foreground">Regional trading activity across Asia Pacific</p>
        </div>

        {/* Map Placeholder */}
        <Card className="trading-card mb-8">
          <CardContent className="p-0">
            <div className="aspect-video bg-secondary/50 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-pulse" />
                <div className="absolute top-1/3 left-1/2 w-4 h-4 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-2/3 left-2/3 w-3 h-3 bg-primary rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
                <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.8s' }} />
              </div>
              <div className="text-center z-10">
                <Globe className="h-16 w-16 text-primary/50 mx-auto mb-4" />
                <p className="text-muted-foreground">Interactive Map View</p>
                <p className="text-xs text-muted-foreground/70 mt-1">Real-time trading signals visualization</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Regions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {regions.map((region) => (
            <Card key={region.name} className="trading-card hover:border-primary/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">{region.name}</CardTitle>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm font-bold text-primary">{region.signals}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {region.countries.map((country) => (
                    <span
                      key={country}
                      className="px-3 py-1 bg-secondary rounded-full text-sm text-muted-foreground"
                    >
                      {country}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default GeographicalView;
