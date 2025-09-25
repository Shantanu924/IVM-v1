import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { CreditCard, Fingerprint, Smartphone, AlertCircle, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface VoterLoginProps {
  onLogin: (user: any) => void;
}

export function VoterLogin({ onLogin }: VoterLoginProps) {
  const [step, setStep] = useState<'credentials' | 'biometric' | 'otp'>('credentials');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [voterIdNumber, setVoterIdNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [biometricVerified, setBiometricVerified] = useState(false);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Demo validation
    if (aadhaarNumber === '1234-5678-9012' && voterIdNumber === 'ABC1234567') {
      setTimeout(() => {
        setStep('biometric');
        setIsLoading(false);
      }, 1500);
    } else {
      setError('Invalid credentials. Demo: Aadhaar=1234-5678-9012, Voter ID=ABC1234567');
      setIsLoading(false);
    }
  };

  const handleBiometricVerification = () => {
    setIsLoading(true);
    setTimeout(() => {
      setBiometricVerified(true);
      setStep('otp');
      setIsLoading(false);
    }, 2000);
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (otpCode === '654321') {
      setTimeout(() => {
        onLogin({
          id: 'VOT001',
          role: 'voter',
          name: 'Rahul Sharma',
          aadhaar: aadhaarNumber,
          voterId: voterIdNumber,
          isAuthenticated: true
        });
        setIsLoading(false);
      }, 1000);
    } else {
      setError('Invalid OTP. Demo code: 654321');
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CreditCard className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <CardTitle className="text-2xl">Voter Authentication</CardTitle>
          <CardDescription>
            Secure login with Aadhaar & Voter ID
          </CardDescription>
          <Badge variant="outline" className="mx-auto">
            Step {step === 'credentials' ? '1' : step === 'biometric' ? '2' : '3'} of 3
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
                <Label htmlFor="aadhaar">Aadhaar Number</Label>
                <Input
                  id="aadhaar"
                  type="text"
                  placeholder="XXXX-XXXX-XXXX"
                  value={aadhaarNumber}
                  onChange={(e) => setAadhaarNumber(e.target.value)}
                  maxLength={14}
                  required
                />
              </div>
              <div>
                <Label htmlFor="voterId">Voter ID Number</Label>
                <Input
                  id="voterId"
                  type="text"
                  placeholder="Enter your Voter ID"
                  value={voterIdNumber}
                  onChange={(e) => setVoterIdNumber(e.target.value)}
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
                    Verifying Identity...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Verify Identity
                  </>
                )}
              </Button>
            </form>
          )}

          {step === 'biometric' && (
            <div className="space-y-4">
              <div className="text-center">
                <Fingerprint className={`h-20 w-20 mx-auto mb-4 ${biometricVerified ? 'text-green-600' : 'text-gray-400'}`} />
                <h3 className="text-lg font-semibold mb-2">Biometric Verification</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Place your finger on the biometric scanner to verify your identity
                </p>
                {biometricVerified && (
                  <Alert className="mb-4">
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>Biometric verification successful!</AlertDescription>
                  </Alert>
                )}
              </div>
              <Button 
                onClick={handleBiometricVerification}
                className="w-full" 
                disabled={isLoading || biometricVerified}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Scanning...
                  </>
                ) : biometricVerified ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Verified
                  </>
                ) : (
                  <>
                    <Fingerprint className="h-4 w-4 mr-2" />
                    Scan Fingerprint
                  </>
                )}
              </Button>
            </div>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOTPSubmit} className="space-y-4">
              <div className="text-center mb-4">
                <Smartphone className="h-12 w-12 text-green-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Enter the OTP sent to your registered mobile number
                </p>
              </div>
              <div>
                <Label htmlFor="otp">One-Time Password</Label>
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
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading || otpCode.length !== 6}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Authenticating...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Complete Login
                  </>
                )}
              </Button>
            </form>
          )}

          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Demo Credentials:</strong><br />
              Aadhaar: 1234-5678-9012<br />
              Voter ID: ABC1234567<br />
              OTP: 654321
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}