import React, { useState, useEffect, Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { ErrorBoundary, ErrorFallback } from './components/error-boundary';
import { AdminLogin } from './components/admin-login';
import { VoterLogin } from './components/voter-login';
import { PollingAdminLogin } from './components/polling-admin-login';
import { DistrictOfficerLogin } from './components/district-officer-login';
import { Vote, Shield, Users, CheckCircle, Monitor, MapPin, Loader2 } from 'lucide-react';

// Lazy load dashboard components to prevent timeouts
const AdminDashboard = React.lazy(() => import('./components/admin-dashboard-simple').then(module => ({ default: module.AdminDashboard })));
const VoterDashboard = React.lazy(() => import('./components/voter-dashboard-simple').then(module => ({ default: module.VoterDashboard })));
const PollingAdminDashboard = React.lazy(() => import('./components/polling-admin-dashboard-simple').then(module => ({ default: module.PollingAdminDashboard })));
const DistrictOfficerDashboard = React.lazy(() => import('./components/district-officer-dashboard-simple').then(module => ({ default: module.DistrictOfficerDashboard })));

// Loading component
function DashboardLoader() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
        <p className="text-gray-600">Loading dashboard...</p>
      </div>
    </div>
  );
}

type UserRole = 'admin' | 'voter' | 'polling-admin' | 'district-officer' | null;

interface User {
  id: string;
  role: UserRole;
  name: string;
  isAuthenticated: boolean;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedRole(null);
  };

  const selectRole = (role: UserRole) => {
    setSelectedRole(role);
  };

  // Role selection screen
  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Vote className="h-12 w-12 text-blue-600 mr-3" />
              <h1 className="text-4xl font-bold text-gray-900">SecureVote</h1>
            </div>
            <p className="text-xl text-gray-600 mb-2">Blockchain-Based Voting System</p>
            <p className="text-gray-500">Transparent • Secure • Verifiable</p>
          </div>

          {/* Features Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Blockchain Security</h3>
                <p className="text-gray-600 text-sm">Every vote is recorded on an immutable blockchain ledger</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Real-time Verification</h3>
                <p className="text-gray-600 text-sm">Instant vote verification and transparent audit trails</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Digital Authentication</h3>
                <p className="text-gray-600 text-sm">Secure Aadhaar and Voter ID based authentication</p>
              </CardContent>
            </Card>
          </div>

          {/* Role Selection */}
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-semibold text-center mb-8">Select Your Role</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-500"
                    onClick={() => selectRole('admin')}>
                <CardHeader className="text-center">
                  <Shield className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                  <CardTitle className="text-lg">Election Commissioner</CardTitle>
                  <CardDescription className="text-sm">Chief Election Commissioner</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-xs text-gray-600">
                    <li>• Start voting nationwide</li>
                    <li>• First to see overall results</li>
                    <li>• Read-only access for integrity</li>
                    <li>• Publish results to public</li>
                  </ul>
                  <Button className="w-full mt-4" size="sm" onClick={() => selectRole('admin')}>
                    Continue as Commissioner
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-purple-500"
                    onClick={() => selectRole('district-officer')}>
                <CardHeader className="text-center">
                  <MapPin className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                  <CardTitle className="text-lg">District Officer</CardTitle>
                  <CardDescription className="text-sm">State/Tehsil/District Authority</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-xs text-gray-600">
                    <li>• Monitor polling booth centers</li>
                    <li>• Manage all ward operations</li>
                    <li>• Ensure booth functionality</li>
                    <li>• Coordinate with polling admins</li>
                  </ul>
                  <Button className="w-full mt-4" size="sm" variant="outline" onClick={() => selectRole('district-officer')}>
                    Continue as Officer
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-orange-500"
                    onClick={() => selectRole('polling-admin')}>
                <CardHeader className="text-center">
                  <Monitor className="h-12 w-12 text-orange-600 mx-auto mb-3" />
                  <CardTitle className="text-lg">Polling Booth Admin</CardTitle>
                  <CardDescription className="text-sm">EVM Operator / Polling Officer</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-xs text-gray-600">
                    <li>• Verify Aadhaar & Voter ID</li>
                    <li>• Operate EVM machines</li>
                    <li>• Manage 2-min voting sessions</li>
                    <li>• Handle voter authentication</li>
                  </ul>
                  <Button className="w-full mt-4" size="sm" variant="outline" onClick={() => selectRole('polling-admin')}>
                    Continue as Booth Admin
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green-500"
                    onClick={() => selectRole('voter')}>
                <CardHeader className="text-center">
                  <Vote className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <CardTitle className="text-lg">Voter Portal</CardTitle>
                  <CardDescription className="text-sm">Citizen / Registered Voter</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-xs text-gray-600">
                    <li>• View voting history & details</li>
                    <li>• Apply for new voter ID</li>
                    <li>• See published election results</li>
                    <li>• Verify voting location & time</li>
                  </ul>
                  <Button className="w-full mt-4" size="sm" variant="outline" onClick={() => selectRole('voter')}>
                    Continue as Voter
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-12 max-w-2xl mx-auto">
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="pt-6">
                <p className="text-sm text-yellow-800 text-center">
                  <strong>Demo System:</strong> This is a prototype demonstration of blockchain voting technology. 
                  Not intended for actual election use. No real personal data should be entered.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Show login screens
  if (!currentUser?.isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedRole(null)}
              className="mb-4"
            >
              ← Back to Role Selection
            </Button>
          </div>
          
          {selectedRole === 'admin' && (
            <AdminLogin onLogin={handleLogin} />
          )}
          
          {selectedRole === 'district-officer' && (
            <DistrictOfficerLogin onLogin={handleLogin} />
          )}
          
          {selectedRole === 'polling-admin' && (
            <PollingAdminLogin onLogin={handleLogin} />
          )}
          
          {selectedRole === 'voter' && (
            <VoterLogin onLogin={handleLogin} />
          )}
        </div>
      </div>
    );
  }

  // Show authenticated dashboards with error boundaries and suspense
  return (
    <div className="min-h-screen bg-gray-50">
      <ErrorBoundary fallback={<ErrorFallback onRetry={() => setCurrentUser(null)} />}>
        <Suspense fallback={<DashboardLoader />}>
          {currentUser.role === 'admin' && (
            <AdminDashboard user={currentUser} onLogout={handleLogout} />
          )}
          
          {currentUser.role === 'district-officer' && (
            <DistrictOfficerDashboard user={currentUser} onLogout={handleLogout} />
          )}
          
          {currentUser.role === 'polling-admin' && (
            <PollingAdminDashboard user={currentUser} onLogout={handleLogout} />
          )}
          
          {currentUser.role === 'voter' && (
            <VoterDashboard user={currentUser} onLogout={handleLogout} />
          )}
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}