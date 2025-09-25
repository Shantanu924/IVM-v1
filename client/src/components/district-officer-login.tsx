import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { MapPin, Shield, AlertCircle } from 'lucide-react';

interface User {
  id: string;
  role: 'district-officer';
  name: string;
  isAuthenticated: boolean;
  district?: string;
  state?: string;
  level?: string;
}

interface DistrictOfficerLoginProps {
  onLogin: (user: User) => void;
}

export function DistrictOfficerLogin({ onLogin }: DistrictOfficerLoginProps) {
  const [formData, setFormData] = useState({
    officerId: '',
    password: '',
    state: '',
    district: '',
    level: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const levels = [
    'State Election Officer',
    'District Collector',
    'Tehsil Officer', 
    'Block Officer'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      if (formData.officerId && formData.password && formData.state && formData.district && formData.level) {
        const user: User = {
          id: `officer_${formData.officerId}`,
          role: 'district-officer',
          name: `${formData.level} - ${formData.district}`,
          isAuthenticated: true,
          district: formData.district,
          state: formData.state,
          level: formData.level
        };
        onLogin(user);
      } else {
        setError('All fields are required');
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-2 border-purple-200">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="h-12 w-12 text-purple-600 mr-3" />
            <Shield className="h-8 w-8 text-purple-500" />
          </div>
          <CardTitle className="text-2xl text-purple-700">District Officer Login</CardTitle>
          <CardDescription>
            State/District/Tehsil Election Authority
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="level">Officer Level</Label>
              <Select value={formData.level} onValueChange={(value) => handleInputChange('level', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your level" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="district">District/Area</Label>
              <Input
                id="district"
                type="text"
                placeholder="Enter district/tehsil/block name"
                value={formData.district}
                onChange={(e) => handleInputChange('district', e.target.value)}
                className="border-purple-200 focus:border-purple-400"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="officerId">Officer ID</Label>
              <Input
                id="officerId"
                type="text"
                placeholder="Enter your officer ID"
                value={formData.officerId}
                onChange={(e) => handleInputChange('officerId', e.target.value)}
                className="border-purple-200 focus:border-purple-400"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="border-purple-200 focus:border-purple-400"
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button 
              type="submit" 
              className="w-full bg-purple-600 hover:bg-purple-700"
              disabled={isLoading}
            >
              {isLoading ? 'Authenticating...' : 'Login as District Officer'}
            </Button>

            <div className="text-center text-sm text-gray-600 mt-6 space-y-2">
              <p className="font-medium">Demo Credentials:</p>
              <div className="bg-gray-50 p-3 rounded text-xs space-y-1">
                <p><strong>Officer ID:</strong> DEMO_OFFICER</p>
                <p><strong>Password:</strong> demo123</p>
                <p><strong>Level:</strong> Any level</p>
                <p><strong>State:</strong> Any state</p>
                <p><strong>District:</strong> Any district name</p>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}