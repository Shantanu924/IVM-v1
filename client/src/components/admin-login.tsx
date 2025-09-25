import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Shield, Key, Smartphone, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface AdminLoginProps {
  onLogin: (user: any) => void;
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [step, setStep] = useState<'credentials' | 'twofa'>('credentials');
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Demo credentials validation
    if (adminId === 'CEC001' && password === 'admin123') {
      setTimeout(() => {
        setStep('twofa');
        setIsLoading(false);
      }, 1000);
    } else {
      setError('Invalid credentials. Demo: ID=CEC001, Password=admin123');
      setIsLoading(false);
    }
  };

  const handleTwoFASubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Demo OTP validation
    if (otpCode === '123456') {
      setTimeout(() => {
        onLogin({
          id: 'CEC001',
          role: 'admin',
          name: 'Chief Election Commissioner',
          isAuthenticated: true
        });
        setIsLoading(false);
      }, 1000);
    } else {
      setError('Invalid OTP. Demo code: 123456');
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader className="text-center">
          <Shield className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <CardTitle className="text-2xl">Administrator Login</CardTitle>
          <CardDescription>
            Secure access for Election Authority
          </CardDescription>
          <Badge variant="outline" className="mx-auto">
            Step {step === 'credentials' ? '1' : '2'} of 2
          </Badge>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert className="mb-4" variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {step === 'credentials' && (
            <form onSubmit={handleCredentialsSubmit} className="space-y-4">
              <div>
                <Label htmlFor="adminId">Administrator ID</Label>
                <Input
                  id="adminId"
                  type="text"
                  placeholder="Enter your Admin ID"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Verifying...
                  </>
                ) : (
                  <>
                    <Key className="h-4 w-4 mr-2" />
                    Continue to 2FA
                  </>
                )}
              </Button>
            </form>
          )}

          {step === 'twofa' && (
            <form onSubmit={handleTwoFASubmit} className="space-y-4">
              <div className="text-center mb-4">
                <Smartphone className="h-12 w-12 text-green-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Enter the 6-digit verification code sent to your registered mobile device
                </p>
              </div>
              <div>
                <Label htmlFor="otp">Verification Code</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="000000"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  maxLength={6}
                  className="text-center text-lg tracking-widest"
                  required
                />
              </div>
              <div className="flex space-x-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setStep('credentials')}
                >
                  Back
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1" 
                  disabled={isLoading || otpCode.length !== 6}
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Verifying...
                    </>
                  ) : (
                    <>
                      <Shield className="h-4 w-4 mr-2" />
                      Login
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Demo Credentials:</strong><br />
              ID: CEC001<br />
              Password: admin123<br />
              OTP: 123456
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}