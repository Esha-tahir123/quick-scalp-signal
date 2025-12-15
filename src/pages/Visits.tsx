import { Layout } from '@/components/Layout';
import { Eye, Users, Clock, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  { title: 'Total Visits', value: '458,234', icon: Eye, change: '+24%' },
  { title: 'Unique Visitors', value: '123,456', icon: Users, change: '+12%' },
  { title: 'Avg. Session', value: '4m 32s', icon: Clock, change: '+8%' },
  { title: 'Bounce Rate', value: '32.4%', icon: TrendingUp, change: '-5%' },
];

const Visits = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Visits</h1>
          <p className="text-muted-foreground">Platform traffic and engagement metrics</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title} className="trading-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs price-up mt-1">{stat.change} from last week</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="trading-card">
          <CardHeader>
            <CardTitle>Recent Visitors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['Tokyo, Japan', 'Sydney, Australia', 'Singapore', 'Hong Kong', 'Seoul, South Korea'].map((location, i) => (
                <div key={location} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-foreground">{location}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{i + 1} min ago</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Visits;
