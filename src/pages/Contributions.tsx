import { Layout } from '@/components/Layout';
import { Users, BarChart3, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const contributions = [
  { title: 'Trade Signals Generated', value: '12,458', icon: Activity, change: '+18%' },
  { title: 'Active Contributors', value: '1,234', icon: Users, change: '+5%' },
  { title: 'Accuracy Rate', value: '87.3%', icon: BarChart3, change: '+2.1%' },
];

const Contributions = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Contributions</h1>
          <p className="text-muted-foreground">Community trading insights and analytics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {contributions.map((item) => (
            <Card key={item.title} className="trading-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{item.title}</CardTitle>
                <item.icon className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{item.value}</div>
                <p className="text-xs price-up mt-1">{item.change} from last month</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="trading-card">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Contributor #{i}</p>
                      <p className="text-sm text-muted-foreground">Submitted EUR/USD signal</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{i * 2} mins ago</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Contributions;
