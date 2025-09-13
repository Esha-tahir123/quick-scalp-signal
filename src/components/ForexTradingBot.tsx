import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react';

interface CurrencyPair {
  symbol: string;
  name: string;
  basePrice: number;
}

interface SignalData {
  type: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  price: number;
  change: number;
  changePercent: number;
  timestamp: Date;
  indicators: {
    rsi: number;
    ma5: number;
    ma20: number;
  };
}

const CURRENCY_PAIRS: CurrencyPair[] = [
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', basePrice: 1.0850 },
  { symbol: 'GBP/USD', name: 'British Pound / US Dollar', basePrice: 1.2650 },
  { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', basePrice: 149.80 },
  { symbol: 'USD/CHF', name: 'US Dollar / Swiss Franc', basePrice: 0.8920 },
  { symbol: 'AUD/USD', name: 'Australian Dollar / US Dollar', basePrice: 0.6580 },
  { symbol: 'USD/CAD', name: 'US Dollar / Canadian Dollar', basePrice: 1.3750 },
  { symbol: 'NZD/USD', name: 'New Zealand Dollar / US Dollar', basePrice: 0.5980 },
  { symbol: 'EUR/GBP', name: 'Euro / British Pound', basePrice: 0.8580 },
];

const TIMEFRAMES = [
  { value: '1m', label: '1 Minute' },
  { value: '5m', label: '5 Minutes' },
  { value: '15m', label: '15 Minutes' },
];

export const ForexTradingBot: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState<CurrencyPair>(CURRENCY_PAIRS[0]);
  const [timeframe, setTimeframe] = useState('5m');
  const [signalData, setSignalData] = useState<SignalData | null>(null);
  const [signalHistory, setSignalHistory] = useState<SignalData[]>([]);
  const [isLive, setIsLive] = useState(true);

  // Simulate real-time forex data
  const generateSignalData = (): SignalData => {
    const pair = selectedPair;
    const volatility = Math.random() * 0.002 - 0.001; // ±0.1%
    const price = pair.basePrice + (pair.basePrice * volatility);
    const change = volatility * pair.basePrice;
    const changePercent = volatility * 100;

    // Simple technical indicators simulation
    const rsi = Math.random() * 100;
    const ma5 = price + (Math.random() * 0.001 - 0.0005) * price;
    const ma20 = price + (Math.random() * 0.002 - 0.001) * price;

    // Signal generation logic
    let signalType: 'BUY' | 'SELL' | 'HOLD';
    let confidence: number;

    if (rsi < 30 && price < ma20) {
      signalType = 'BUY';
      confidence = Math.min(90, 60 + (30 - rsi));
    } else if (rsi > 70 && price > ma20) {
      signalType = 'SELL';
      confidence = Math.min(90, 30 + (rsi - 70));
    } else {
      signalType = 'HOLD';
      confidence = Math.random() * 40 + 30;
    }

    return {
      type: signalType,
      confidence: Math.round(confidence),
      price: Number(price.toFixed(selectedPair.symbol.includes('JPY') ? 3 : 5)),
      change: Number(change.toFixed(selectedPair.symbol.includes('JPY') ? 3 : 5)),
      changePercent: Number(changePercent.toFixed(2)),
      timestamp: new Date(),
      indicators: {
        rsi: Number(rsi.toFixed(1)),
        ma5: Number(ma5.toFixed(selectedPair.symbol.includes('JPY') ? 3 : 5)),
        ma20: Number(ma20.toFixed(selectedPair.symbol.includes('JPY') ? 3 : 5)),
      },
    };
  };

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const newSignal = generateSignalData();
      setSignalData(newSignal);
      
      // Add to history (keep last 10)
      setSignalHistory(prev => [newSignal, ...prev.slice(0, 9)]);
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedPair, timeframe, isLive]);

  const getSignalIcon = (type: string) => {
    switch (type) {
      case 'BUY':
        return <TrendingUp className="w-4 h-4" />;
      case 'SELL':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <Minus className="w-4 h-4" />;
    }
  };

  const getSignalClass = (type: string) => {
    switch (type) {
      case 'BUY':
        return 'signal-bull pulse-bull';
      case 'SELL':
        return 'signal-bear pulse-bear';
      default:
        return 'signal-neutral';
    }
  };

  const getPriceClass = (change: number) => {
    return change >= 0 ? 'price-up' : 'price-down';
  };

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Forex Signal Bot
        </h1>
        <p className="text-muted-foreground">Real-time scalping signals for currency pairs</p>
      </div>

      {/* Controls */}
      <Card className="trading-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Trading Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Currency Pair</label>
              <Select
                value={selectedPair.symbol}
                onValueChange={(value) => {
                  const pair = CURRENCY_PAIRS.find(p => p.symbol === value);
                  if (pair) setSelectedPair(pair);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCY_PAIRS.map((pair) => (
                    <SelectItem key={pair.symbol} value={pair.symbol}>
                      <div>
                        <div className="font-medium">{pair.symbol}</div>
                        <div className="text-xs text-muted-foreground">{pair.name}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Timeframe</label>
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TIMEFRAMES.map((tf) => (
                    <SelectItem key={tf.value} value={tf.value}>
                      {tf.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Button
                variant={isLive ? "default" : "secondary"}
                onClick={() => setIsLive(!isLive)}
                className="w-full"
              >
                {isLive ? '🟢 Live' : '🔴 Stopped'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Signal */}
      {signalData && (
        <Card className="trading-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Current Signal - {selectedPair.symbol}</span>
              <Badge variant="secondary" className="text-xs">
                {timeframe} • {signalData.timestamp.toLocaleTimeString()}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Main Signal */}
            <div className="text-center space-y-4">
              <div className={`${getSignalClass(signalData.type)} px-8 py-4 rounded-xl flex items-center justify-center gap-3 text-lg`}>
                {getSignalIcon(signalData.type)}
                <span>{signalData.type}</span>
                <span className="text-sm opacity-90">{signalData.confidence}%</span>
              </div>
            </div>

            {/* Price Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center space-y-2">
                <div className="text-sm text-muted-foreground">Current Price</div>
                <div className="text-2xl font-mono font-bold">{signalData.price}</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-sm text-muted-foreground">Change</div>
                <div className={`text-xl font-mono font-bold ${getPriceClass(signalData.change)}`}>
                  {signalData.change >= 0 ? '+' : ''}{signalData.change}
                </div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-sm text-muted-foreground">Change %</div>
                <div className={`text-xl font-mono font-bold ${getPriceClass(signalData.changePercent)}`}>
                  {signalData.changePercent >= 0 ? '+' : ''}{signalData.changePercent}%
                </div>
              </div>
            </div>

            {/* Technical Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
              <div className="text-center space-y-2">
                <div className="text-sm text-muted-foreground">RSI</div>
                <div className={`text-lg font-mono ${signalData.indicators.rsi < 30 ? 'price-up' : signalData.indicators.rsi > 70 ? 'price-down' : 'text-foreground'}`}>
                  {signalData.indicators.rsi}
                </div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-sm text-muted-foreground">MA(5)</div>
                <div className="text-lg font-mono">{signalData.indicators.ma5}</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-sm text-muted-foreground">MA(20)</div>
                <div className="text-lg font-mono">{signalData.indicators.ma20}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Signal History */}
      {signalHistory.length > 0 && (
        <Card className="trading-card">
          <CardHeader>
            <CardTitle>Signal History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {signalHistory.slice(0, 5).map((signal, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 border border-border/50">
                  <div className="flex items-center gap-3">
                    <Badge className={`${getSignalClass(signal.type)} px-3 py-1`}>
                      {getSignalIcon(signal.type)}
                      <span className="ml-1">{signal.type}</span>
                    </Badge>
                    <div className="font-mono text-sm">{signal.price}</div>
                  </div>
                  <div className="text-right">
                    <div className={`font-mono text-sm ${getPriceClass(signal.changePercent)}`}>
                      {signal.changePercent >= 0 ? '+' : ''}{signal.changePercent}%
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {signal.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
