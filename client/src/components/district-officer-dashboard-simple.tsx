import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  MapPin, 
  Users, 
  Building, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  LogOut,
  Activity
} from 'lucide-react';

interface User {
  id: string;
  role: 'district-officer';
  name: string;
  isAuthenticated: boolean;
  district?: string;
  state?: string;
  level?: string;
}

interface DistrictOfficerDashboardProps {
  user: User;
  onLogout: () => void;
}

export function DistrictOfficerDashboard({ user, onLogout }: DistrictOfficerDashboardProps) {
  const [electionStatus] = useState<'waiting' | 'active' | 'completed'>('active');

  // Demo data
  const totalBooths = 18;
  const activeBooths = 14;
  const offlineBooths = 2;
  const boothsWithIssues = 2;
  const totalVotersProcessed = 12450;
  const totalEligibleVoters = 18500;
  const overallTurnout = (totalVotersProcessed / totalEligibleVoters) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <MapPin className="h-8 w-8 text-purple-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">District Officer Dashboard</h1>
                <p className="text-gray-600">{user.level} - {user.district}, {user.state}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge 
                variant={electionStatus === 'active' ? 'default' : electionStatus === 'completed' ? 'secondary' : 'outline'}
                className="px-3 py-1"
              >
                {electionStatus === 'active' ? 'Election Active' : 
                 electionStatus === 'completed' ? 'Election Completed' : 'Waiting for Election Start'}
              </Badge>
              <Button variant="outline" onClick={onLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {electionStatus === 'waiting' && (
          <Alert className="mb-6">
            <Clock className="h-4 w-4" />
            <AlertDescription>
              Waiting for Election Commissioner to start the election. All polling booths are in setup mode.
            </AlertDescription>
          </Alert>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Booths</p>
                  <p className="text-3xl font-bold text-gray-900">{totalBooths}</p>
                </div>
                <Building className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Booths</p>
                  <p className="text-3xl font-bold text-green-600">{activeBooths}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Issues/Offline</p>
                  <p className="text-3xl font-bold text-red-600">{offlineBooths + boothsWithIssues}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Voter Turnout</p>
                  <p className="text-3xl font-bold text-blue-600">{overallTurnout.toFixed(1)}%</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Overall Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span>Voters Processed</span>
                  <span>{totalVotersProcessed.toLocaleString()} / {totalEligibleVoters.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-purple-600 h-3 rounded-full" 
                    style={{ width: `${overallTurnout}%` }}
                  ></div>
                </div>
                <div className="text-center text-2xl font-bold text-purple-600">
                  {overallTurnout.toFixed(1)}% Turnout
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Booth Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Active</span>
                  </div>
                  <span className="font-semibold">{activeBooths}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm">Offline</span>
                  </div>
                  <span className="font-semibold">{offlineBooths}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Issues</span>
                  </div>
                  <span className="font-semibold">{boothsWithIssues}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Monitoring */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Live Monitoring Dashboard</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Ward 1 - Booth 1', ward: 'Ward 1', status: 'active', progress: 78.5 },
                { name: 'Ward 2 - Booth 1', ward: 'Ward 2', status: 'active', progress: 65.2 },
                { name: 'Ward 3 - Booth 1', ward: 'Ward 3', status: 'issues', progress: 45.8 },
                { name: 'Ward 4 - Booth 1', ward: 'Ward 4', status: 'offline', progress: 0 },
                { name: 'Ward 5 - Booth 1', ward: 'Ward 5', status: 'active', progress: 82.1 }
              ].map((booth, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      booth.status === 'active' ? 'bg-green-500' :
                      booth.status === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
                    }`}></div>
                    <div>
                      <p className="font-medium text-sm">{booth.name}</p>
                      <p className="text-xs text-gray-600">{booth.ward}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {booth.progress.toFixed(1)}% Complete
                    </p>
                    <p className="text-xs text-gray-600 capitalize">{booth.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}