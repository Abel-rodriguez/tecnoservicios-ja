import React, { useState, useEffect } from 'react';
import { X, Calculator as CalcIcon, DollarSign, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useI18n } from '@/contexts/I18nContext';
import { toast } from 'sonner';

interface CalculatorProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile?: boolean;
}

export const Calculator: React.FC<CalculatorProps> = ({ isOpen, onClose, isMobile = false }) => {
  const { t } = useI18n();
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);

  // Currency converter
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('VES');
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({});
  const [result, setResult] = useState('');
  const [isLoadingRates, setIsLoadingRates] = useState(false);

  // Fetch exchange rates
  useEffect(() => {
    fetchExchangeRates();
  }, []);

  const fetchExchangeRates = async () => {
    setIsLoadingRates(true);
    try {
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const data = await response.json();
      setExchangeRates(data.rates);
      toast.success(t.calculator.ratesUpdated);
    } catch (error) {
      console.error('Error fetching exchange rates:', error);
      toast.error(t.calculator.ratesError);
      // Fallback rates
      setExchangeRates({
        USD: 1,
        EUR: 0.92,
        JPY: 149.50,
        VES: 36.25
      });
    } finally {
      setIsLoadingRates(false);
    }
  };

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setNewNumber(false);
    }
  };

  const handleConvert = () => {
    const amountNum = parseFloat(amount);
    if (!isNaN(amountNum) && exchangeRates[fromCurrency] && exchangeRates[toCurrency]) {
      // Convert to USD first, then to target currency
      const inUSD = amountNum / exchangeRates[fromCurrency];
      const converted = inUSD * exchangeRates[toCurrency];
      setResult(converted.toFixed(2));
    }
  };

  const buttonClass = "h-12 sm:h-14 text-base sm:text-lg font-semibold transition-all hover:scale-105 active:scale-95";

  return (
    <div
      className={cn(
        "fixed z-50 bg-card border-l border-border shadow-2xl transition-transform duration-500 ease-out",
        isMobile ? "bottom-0 left-0 right-0 h-[85vh] rounded-t-3xl" : "top-0 right-0 h-full w-96",
        isOpen 
          ? isMobile ? "translate-y-0" : "translate-x-0" 
          : isMobile ? "translate-y-full" : "translate-x-full"
      )}
      style={{
        boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.3)',
      }}
    >
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="flex items-center gap-2">
            <CalcIcon className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">{t.calculator.title}</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-destructive/20 hover:text-destructive"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <Tabs defaultValue="calculator" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="calculator">{t.calculator.calculator}</TabsTrigger>
              <TabsTrigger value="currency">{t.calculator.currency}</TabsTrigger>
            </TabsList>

            <TabsContent value="calculator" className="space-y-4">
              <div className="bg-muted/30 rounded-lg p-4 border border-border">
                <div className="text-right text-3xl sm:text-4xl font-mono font-bold text-foreground break-all">
                  {display}
                </div>
                {operation && (
                  <div className="text-right text-sm text-muted-foreground mt-1">
                    {previousValue} {operation}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-4 gap-2">
                <Button onClick={handleClear} variant="destructive" className={buttonClass}>
                  C
                </Button>
                <Button onClick={() => handleOperation('÷')} variant="secondary" className={buttonClass}>
                  ÷
                </Button>
                <Button onClick={() => handleOperation('×')} variant="secondary" className={buttonClass}>
                  ×
                </Button>
                <Button onClick={() => handleOperation('-')} variant="secondary" className={buttonClass}>
                  -
                </Button>

                {[7, 8, 9].map(num => (
                  <Button key={num} onClick={() => handleNumber(String(num))} variant="outline" className={buttonClass}>
                    {num}
                  </Button>
                ))}
                <Button onClick={() => handleOperation('+')} variant="secondary" className={cn(buttonClass, "row-span-2")}>
                  +
                </Button>

                {[4, 5, 6].map(num => (
                  <Button key={num} onClick={() => handleNumber(String(num))} variant="outline" className={buttonClass}>
                    {num}
                  </Button>
                ))}

                {[1, 2, 3].map(num => (
                  <Button key={num} onClick={() => handleNumber(String(num))} variant="outline" className={buttonClass}>
                    {num}
                  </Button>
                ))}
                <Button onClick={handleEquals} variant="default" className={cn(buttonClass, "row-span-2 bg-primary")}>
                  =
                </Button>

                <Button onClick={() => handleNumber('0')} variant="outline" className={cn(buttonClass, "col-span-2")}>
                  0
                </Button>
                <Button onClick={handleDecimal} variant="outline" className={buttonClass}>
                  .
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="currency" className="space-y-4">
              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      {t.calculator.currencyConverter}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={fetchExchangeRates}
                      disabled={isLoadingRates}
                      className="h-8 w-8"
                    >
                      <RefreshCw className={cn("w-4 h-4", isLoadingRates && "animate-spin")} />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>{t.calculator.amount}</Label>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="text-lg"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>{t.calculator.from}</Label>
                      <select
                        value={fromCurrency}
                        onChange={(e) => setFromCurrency(e.target.value)}
                        className="w-full h-10 px-3 rounded-md border border-input bg-background"
                      >
                        <option value="USD">USD - {t.calculator.usd}</option>
                        <option value="EUR">EUR - {t.calculator.eur}</option>
                        <option value="JPY">JPY - {t.calculator.jpy}</option>
                        <option value="VES">VES - {t.calculator.ves}</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label>{t.calculator.to}</Label>
                      <select
                        value={toCurrency}
                        onChange={(e) => setToCurrency(e.target.value)}
                        className="w-full h-10 px-3 rounded-md border border-input bg-background"
                      >
                        <option value="VES">VES - {t.calculator.ves}</option>
                        <option value="USD">USD - {t.calculator.usd}</option>
                        <option value="EUR">EUR - {t.calculator.eur}</option>
                        <option value="JPY">JPY - {t.calculator.jpy}</option>
                      </select>
                    </div>
                  </div>

                  {exchangeRates[fromCurrency] && exchangeRates[toCurrency] && (
                    <div className="bg-muted/30 rounded-lg p-3 text-sm text-muted-foreground">
                      1 {fromCurrency} = {(exchangeRates[toCurrency] / exchangeRates[fromCurrency]).toFixed(4)} {toCurrency}
                    </div>
                  )}

                  <Button onClick={handleConvert} className="w-full" size="lg">
                    {t.calculator.convert}
                  </Button>

                  {result && (
                    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
                      <div className="text-sm text-muted-foreground mb-1">{t.calculator.result}</div>
                      <div className="text-2xl font-bold text-primary">
                        {result} {toCurrency}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {amount} {fromCurrency}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};
