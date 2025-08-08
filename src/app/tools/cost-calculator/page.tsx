'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Calculator, DollarSign, Home, Car, ShoppingCart, Heart, Utensils } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface CostData {
  city: string;
  state: string;
  rentOneBedroom: number;
  rentTwoBedroom: number;
  utilities: number;
  groceries: number;
  transportation: number;
  healthcare: number;
  entertainment: number;
  dining: number;
}

const sampleCities: CostData[] = [
  {
    city: 'Toronto',
    state: 'ON',
    rentOneBedroom: 2200,
    rentTwoBedroom: 3000,
    utilities: 150,
    groceries: 400,
    transportation: 156,
    healthcare: 200,
    entertainment: 200,
    dining: 300,
  },
  {
    city: 'Vancouver',
    state: 'BC',
    rentOneBedroom: 2500,
    rentTwoBedroom: 3500,
    utilities: 120,
    groceries: 450,
    transportation: 174,
    healthcare: 180,
    entertainment: 250,
    dining: 350,
  },
  {
    city: 'New York',
    state: 'NY',
    rentOneBedroom: 3500,
    rentTwoBedroom: 5000,
    utilities: 200,
    groceries: 500,
    transportation: 127,
    healthcare: 400,
    entertainment: 300,
    dining: 400,
  },
  {
    city: 'San Francisco',
    state: 'CA',
    rentOneBedroom: 3800,
    rentTwoBedroom: 5500,
    utilities: 180,
    groceries: 550,
    transportation: 100,
    healthcare: 450,
    entertainment: 350,
    dining: 450,
  },
  {
    city: 'Chicago',
    state: 'IL',
    rentOneBedroom: 1800,
    rentTwoBedroom: 2500,
    utilities: 140,
    groceries: 350,
    transportation: 108,
    healthcare: 300,
    entertainment: 200,
    dining: 280,
  },
  {
    city: 'Montreal',
    state: 'QC',
    rentOneBedroom: 1400,
    rentTwoBedroom: 1900,
    utilities: 110,
    groceries: 320,
    transportation: 83,
    healthcare: 150,
    entertainment: 180,
    dining: 250,
  },
];

export default function CostCalculatorPage() {
  const [selectedCity, setSelectedCity] = useState<CostData | null>(null);
  const [apartmentType, setApartmentType] = useState<'one' | 'two'>('one');
  const [customExpenses, setCustomExpenses] = useState({
    personalCare: 100,
    clothing: 150,
    savings: 500,
    miscellaneous: 200,
  });

  const calculateTotal = (city: CostData) => {
    const rent = apartmentType === 'one' ? city.rentOneBedroom : city.rentTwoBedroom;
    return (
      rent +
      city.utilities +
      city.groceries +
      city.transportation +
      city.healthcare +
      city.entertainment +
      city.dining +
      customExpenses.personalCare +
      customExpenses.clothing +
      customExpenses.savings +
      customExpenses.miscellaneous
    );
  };

  const costCategories = selectedCity ? [
    {
      icon: Home,
      name: 'Housing',
      amount: (apartmentType === 'one' ? selectedCity.rentOneBedroom : selectedCity.rentTwoBedroom) + selectedCity.utilities,
      description: `${apartmentType === 'one' ? '1' : '2'} bedroom rent + utilities`,
      color: 'bg-blue-500',
    },
    {
      icon: ShoppingCart,
      name: 'Groceries',
      amount: selectedCity.groceries,
      description: 'Monthly food shopping',
      color: 'bg-green-500',
    },
    {
      icon: Car,
      name: 'Transportation',
      amount: selectedCity.transportation,
      description: 'Public transit or car expenses',
      color: 'bg-purple-500',
    },
    {
      icon: Heart,
      name: 'Healthcare',
      amount: selectedCity.healthcare,
      description: 'Insurance and medical costs',
      color: 'bg-red-500',
    },
    {
      icon: Utensils,
      name: 'Dining & Entertainment',
      amount: selectedCity.entertainment + selectedCity.dining,
      description: 'Restaurants and activities',
      color: 'bg-yellow-500',
    },
    {
      icon: DollarSign,
      name: 'Personal & Savings',
      amount: customExpenses.personalCare + customExpenses.clothing + customExpenses.savings + customExpenses.miscellaneous,
      description: 'Personal care, clothing, savings',
      color: 'bg-indigo-500',
    },
  ] : [];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Calculator className="h-8 w-8 text-blue-600 mr-2" />
          <h1 className="text-3xl font-bold text-gray-900">Cost of Living Calculator</h1>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Compare living costs between major cities and estimate your monthly budget 
          for housing, food, transportation, and other essential expenses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* City Selection */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Select a City</CardTitle>
              <CardDescription>
                Choose a city to see detailed cost breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sampleCities.map((city, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCity(city)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      selectedCity?.city === city.city
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium">{city.city}, {city.state}</div>
                    <div className="text-sm text-gray-600">
                      1BR: {formatCurrency(city.rentOneBedroom)} • 
                      2BR: {formatCurrency(city.rentTwoBedroom)}
                    </div>
                  </button>
                ))}
              </div>

              {selectedCity && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium mb-3">Apartment Type</h3>
                  <div className="flex gap-2">
                    <Button
                      variant={apartmentType === 'one' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setApartmentType('one')}
                    >
                      1 Bedroom
                    </Button>
                    <Button
                      variant={apartmentType === 'two' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setApartmentType('two')}
                    >
                      2 Bedroom
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Custom Expenses */}
          {selectedCity && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Customize Your Expenses</CardTitle>
                <CardDescription>
                  Adjust personal expenses to match your lifestyle
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Personal Care</label>
                    <Input
                      type="number"
                      value={customExpenses.personalCare}
                      onChange={(e) => setCustomExpenses(prev => ({
                        ...prev,
                        personalCare: Number(e.target.value)
                      }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Clothing</label>
                    <Input
                      type="number"
                      value={customExpenses.clothing}
                      onChange={(e) => setCustomExpenses(prev => ({
                        ...prev,
                        clothing: Number(e.target.value)
                      }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Savings Goal</label>
                    <Input
                      type="number"
                      value={customExpenses.savings}
                      onChange={(e) => setCustomExpenses(prev => ({
                        ...prev,
                        savings: Number(e.target.value)
                      }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Miscellaneous</label>
                    <Input
                      type="number"
                      value={customExpenses.miscellaneous}
                      onChange={(e) => setCustomExpenses(prev => ({
                        ...prev,
                        miscellaneous: Number(e.target.value)
                      }))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-2">
          {selectedCity ? (
            <>
              {/* Summary Card */}
              <Card className="mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                <CardContent className="p-8">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">
                      Monthly Cost in {selectedCity.city}
                    </h2>
                    <div className="text-4xl font-bold mb-2">
                      {formatCurrency(calculateTotal(selectedCity))}
                    </div>
                    <p className="text-blue-100">
                      Estimated total monthly expenses for {apartmentType === 'one' ? '1' : '2'} bedroom apartment
                    </p>
                    <div className="mt-4 pt-4 border-t border-blue-400">
                      <div className="text-sm">
                        Recommended annual income: {formatCurrency(calculateTotal(selectedCity) * 12 * 1.3)}
                      </div>
                      <div className="text-xs text-blue-200 mt-1">
                        Based on 30% of income rule
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Cost Breakdown</CardTitle>
                  <CardDescription>
                    Monthly expenses by category
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {costCategories.map((category, index) => {
                      const percentage = (category.amount / calculateTotal(selectedCity)) * 100;
                      return (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <div className={`p-2 rounded-lg ${category.color} text-white mr-3`}>
                              <category.icon className="h-5 w-5" />
                            </div>
                            <div>
                              <div className="font-medium">{category.name}</div>
                              <div className="text-sm text-gray-600">{category.description}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-lg">
                              {formatCurrency(category.amount)}
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {percentage.toFixed(1)}%
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Tips */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Money-Saving Tips for {selectedCity.city}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">🏠 Housing</h4>
                      <p className="text-sm text-gray-600">
                        Consider roommates or suburbs for lower rent. Look for inclusive utilities.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">🚊 Transportation</h4>
                      <p className="text-sm text-gray-600">
                        Use monthly transit passes and consider bike-sharing programs.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">🛒 Groceries</h4>
                      <p className="text-sm text-gray-600">
                        Shop at discount stores, use coupons, and cook at home more often.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">🎯 Entertainment</h4>
                      <p className="text-sm text-gray-600">
                        Take advantage of free events, parks, and community activities.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Calculator className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium mb-2">Select a City to Get Started</h3>
                <p>Choose a city from the left panel to see detailed cost analysis</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
