import { Layout } from '@/components/Layout';
import { Globe, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const countries = [
  { name: 'Japan', code: 'JPY', trend: 'up', change: '+0.45%' },
  { name: 'China', code: 'CNY', trend: 'down', change: '-0.23%' },
  { name: 'Australia', code: 'AUD', trend: 'up', change: '+0.67%' },
  { name: 'South Korea', code: 'KRW', trend: 'neutral', change: '0.00%' },
  { name: 'Singapore', code: 'SGD', trend: 'up', change: '+0.12%' },
  { name: 'India', code: 'INR', trend: 'down', change: '-0.18%' },
];

const Countries = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Countries</h1>
          <p className="text-muted-foreground">Asia Pacific region currency overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map((country) => (
            <Card key={country.code} className="trading-card hover:border-primary/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">{country.name}</CardTitle>
                <Globe className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-foreground">{country.code}</span>
                  <div className={`flex items-center gap-1 ${
                    country.trend === 'up' ? 'price-up' : 
                    country.trend === 'down' ? 'price-down' : 'text-muted-foreground'
                  }`}>
                    {country.trend === 'up' && <TrendingUp className="h-4 w-4" />}
                    {country.trend === 'down' && <TrendingDown className="h-4 w-4" />}
                    {country.trend === 'neutral' && <Minus className="h-4 w-4" />}
                    <span className="font-semibold">{country.change}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Countries;
