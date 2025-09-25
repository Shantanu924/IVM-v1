import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { 
  MapPin, 
  Users, 
  Building, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  LogOut,
  Monitor,
  Wifi,
  WifiOff,
  Eye,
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

interface PollingBooth {
  id: string;
  name: string;
  address: string;
  ward: string;
  status: 'active' | 'offline' | 'issues' | 'setup';
  votersProcessed: number;
  totalVoters: number;
  lastUpdate: string;
  admin: string;
  evmStatus: 'operational' | 'maintenance' | 'error';
}

export function DistrictOfficerDashboard({ user, onLogout }: DistrictOfficerDashboardProps) {
  const [electionStatus, setElectionStatus] = useState<'waiting' | 'active' | 'completed'>('waiting');
  const [pollingBooths, setPollingBooths] = useState<PollingBooth[]>([]);
  const [selectedWard, setSelectedWard] = useState<string>('all');

  // Initialize polling booths data
  useEffect(() => {
    const generateBooths = (): PollingBooth[] => {
      const booths: PollingBooth[] = [];
      const wards = ['Ward 1', 'Ward 2', 'Ward 3', 'Ward 4', 'Ward 5', 'Ward 6'];
      const statuses: Array<'active' | 'offline' | 'issues' | 'setup'> = ['active', 'active', 'active', 'offline', 'issues', 'setup'];
      const evmStatuses: Array<'operational' | 'maintenance' | 'error'> = ['operational', 'operational', 'maintenance', 'operational', 'error', 'operational'];

      wards.forEach((ward, index) => {
        for (let i = 1; i <= 3; i++) {
          booths.push({
            id: `booth_${ward.replace(' ', '_').toLowerCase()}_${i}`,
            name: `${ward} - Booth ${i}`,
            address: `${ward} Community Center ${i}, ${user.district}`,
            ward,
            status: statuses[(index * 3 + i - 1) % statuses.length],
            votersProcessed: Math.floor(Math.random() * 150) + 50,
            totalVoters: 300 + Math.floor(Math.random() * 200),
            lastUpdate: new Date(Date.now() - Math.random() * 3600000).toLocaleTimeString(),
            admin: `Admin ${index + 1}-${i}`,
            evmStatus: evmStatuses[(index * 3 + i - 1) % evmStatuses.length]
          });
        }
      });
      return booths;
    };

    setPollingBooths(generateBooths());

    // Simulate election status check
    const timer = setTimeout(() => {
      setElectionStatus('active');
    }, 2000);

    return () => clearTimeout(timer);
  }, [user.district]);

  // Update booth data periodically
  useEffect(() => {
    if (electionStatus === 'active') {
      const interval = setInterval(() => {
        setPollingBooths(prev => prev.map(booth => ({
          ...booth,
          votersProcessed: booth.status === 'active' ? 
            Math.min(booth.votersProcessed + Math.floor(Math.random() * 3), booth.totalVoters) : 
            booth.votersProcessed,
          lastUpdate: new Date().toLocaleTimeString()
        })));
      }, 10000);

      return () => clearInterval(interval);
    }
  }, [electionStatus]);

  const filteredBooths = selectedWard === 'all' ? 
    pollingBooths : 
    pollingBooths.filter(booth => booth.ward === selectedWard);

  const totalBooths = pollingBooths.length;
  const activeBooths = pollingBooths.filter(b => b.status === 'active').length;
  const offlineBooths = pollingBooths.filter(b => b.status === 'offline').length;
  const boothsWithIssues = pollingBooths.filter(b => b.status === 'issues').length;

  const totalVotersProcessed = pollingBooths.reduce((sum, booth) => sum + booth.votersProcessed, 0);
  const totalEligibleVoters = pollingBooths.reduce((sum, booth) => sum + booth.totalVoters, 0);
  const overallTurnout = totalEligibleVoters > 0 ? (totalVotersProcessed / totalEligibleVoters) * 100 : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'offline': return 'bg-red-500';
      case 'issues': return 'bg-yellow-500';
      case 'setup': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'offline': return <WifiOff className="h-4 w-4" />;
      case 'issues': return <AlertTriangle className="h-4 w-4" />;
      case 'setup': return <Clock className="h-4 w-4" />;
      default: return <Monitor className="h-4 w-4" />;
    }
  };

  const getEvmStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'text-green-600';
      case 'maintenance': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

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

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="booths">Polling Booths</TabsTrigger>
            <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Overall Progress</CardTitle>
                  <CardDescription>Voter turnout across all polling booths</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>Voters Processed</span>
                      <span>{totalVotersProcessed.toLocaleString()} / {totalEligibleVoters.toLocaleString()}</span>
                    </div>
                    <Progress value={overallTurnout} className="h-3" />
                    <div className="text-center text-2xl font-bold text-purple-600">
                      {overallTurnout.toFixed(1)}% Turnout
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Booth Status Distribution</CardTitle>
                  <CardDescription>Current status of all polling booths</CardDescription>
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
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Setup</span>
                      </div>
                      <span className="font-semibold">{pollingBooths.filter(b => b.status === 'setup').length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="booths" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Polling Booth Management</h3>
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium">Filter by Ward:</label>
                <select 
                  value={selectedWard} 
                  onChange={(e) => setSelectedWard(e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm"
                >
                  <option value="all">All Wards</option>
                  {Array.from(new Set(pollingBooths.map(b => b.ward))).map(ward => (
                    <option key={ward} value={ward}>{ward}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooths.map((booth) => (
                <Card key={booth.id} className="border-l-4" style={{borderLeftColor: getStatusColor(booth.status).replace('bg-', '')}}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{booth.name}</CardTitle>
                      <Badge variant="outline" className="flex items-center space-x-1">
                        {getStatusIcon(booth.status)}
                        <span className="capitalize">{booth.status}</span>
                      </Badge>
                    </div>
                    <CardDescription className="text-xs">{booth.address}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{booth.votersProcessed} / {booth.totalVoters}</span>
                    </div>
                    <Progress 
                      value={(booth.votersProcessed / booth.totalVoters) * 100} 
                      className="h-2"
                    />
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span>Admin: {booth.admin}</span>
                      <span>Updated: {booth.lastUpdate}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span>EVM Status:</span>
                      <span className={`font-medium capitalize ${getEvmStatusColor(booth.evmStatus)}`}>
                        {booth.evmStatus}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Live Monitoring Dashboard</span>
                </CardTitle>
                <CardDescription>Real-time updates from all polling booths</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pollingBooths.slice(0, 5).map((booth) => (
                    <div key={booth.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(booth.status)}`}></div>
                        <div>
                          <p className="font-medium text-sm">{booth.name}</p>
                          <p className="text-xs text-gray-600">{booth.ward}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {((booth.votersProcessed / booth.totalVoters) * 100).toFixed(1)}% Complete
                        </p>
                        <p className="text-xs text-gray-600">Last: {booth.lastUpdate}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}