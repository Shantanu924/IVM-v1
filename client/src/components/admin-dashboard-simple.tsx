import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Shield, 
  LogOut, 
  Play, 
  Square, 
  Users, 
  BarChart3, 
  CheckCircle,
  AlertTriangle,
  Zap
} from 'lucide-react';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
}

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [electionStatus, setElectionStatus] = useState<'not-started' | 'active' | 'counting' | 'completed'>('not-started');
  const [isLoading, setIsLoading] = useState(false);
  const [serverOnline] = useState(true);

  // Demo data
  const liveData = {
    totalVoters: 150000,
    votedCount: 45230,
    activePollingStations: 45,
    completedStations: 8
  };

  const voterTurnout = (liveData.votedCount / liveData.totalVoters) * 100;

  const toggleElection = async () => {
    setIsLoading(true);
    
    // Demo mode - simulate election status changes
    setTimeout(() => {
      if (electionStatus === 'not-started') {
        setElectionStatus('active');
        alert('Election started successfully nationwide!');
      } else if (electionStatus === 'active') {
        setElectionStatus('counting');
        alert('Voting stopped. Vote counting has begun.');
      } else if (electionStatus === 'counting') {
        setElectionStatus('completed');
        alert('Election finalized. Results are now available.');
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold">Election Commissioner Dashboard</h1>
                <p className="text-gray-600">Chief Election Commissioner - {user.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge 
                variant={serverOnline ? 'default' : 'destructive'}
                className="text-sm"
              >
                {serverOnline ? 'Server Online' : 'Server Offline'}
              </Badge>
              <Badge 
                variant={electionStatus === 'active' ? 'default' : 'secondary'}
                className="text-sm"
              >
                {electionStatus === 'not-started' && 'Election Not Started'}
                {electionStatus === 'active' && 'Election In Progress'}
                {electionStatus === 'counting' && 'Vote Counting'}
                {electionStatus === 'completed' && 'Election Completed'}
              </Badge>
              <Button variant="outline" onClick={onLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        {/* Election Active Alert */}
        {electionStatus === 'active' && (
          <Alert className="border-2 border-green-200 bg-green-50 mb-6">
            <Zap className="h-4 w-4" />
            <AlertDescription>
              <strong>Election Live:</strong> Voting is currently in progress across all polling stations. Real-time monitoring is active.
            </AlertDescription>
          </Alert>
        )}

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-blue-800">Election Control</h3>
                  <p className="text-sm text-blue-600 mt-1">Manage election lifecycle</p>
                </div>
                <Button 
                  onClick={toggleElection}
                  variant={electionStatus === 'active' ? 'destructive' : 'default'}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <>
                      {electionStatus === 'not-started' && <Play className="h-4 w-4 mr-2" />}
                      {electionStatus === 'active' && <Square className="h-4 w-4 mr-2" />}
                      {electionStatus === 'counting' && <BarChart3 className="h-4 w-4 mr-2" />}
                      {electionStatus === 'completed' && <CheckCircle className="h-4 w-4 mr-2" />}
                      {electionStatus === 'not-started' && 'Start Election'}
                      {electionStatus === 'active' && 'Stop Election'}
                      {electionStatus === 'counting' && 'Finalize'}
                      {electionStatus === 'completed' && 'Completed'}
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-green-800">Live Monitoring</h3>
                  <p className="text-sm text-green-600 mt-1">Real-time election data</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-700">{voterTurnout.toFixed(1)}%</div>
                  <p className="text-sm text-green-600">Turnout</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 bg-purple-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-purple-800">Results Status</h3>
                  <p className="text-sm text-purple-600 mt-1">Election results</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-purple-700">
                    {electionStatus === 'completed' ? 'Available' : 'Pending'}
                  </div>
                  <p className="text-xs text-purple-600">
                    {electionStatus === 'completed' ? 'Ready to publish' : 'Not ready'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{liveData.totalVoters.toLocaleString()}</div>
              <p className="text-gray-600">Total Registered Voters</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{liveData.votedCount.toLocaleString()}</div>
              <p className="text-gray-600">Votes Cast</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{voterTurnout.toFixed(1)}%</div>
              <p className="text-gray-600">Voter Turnout</p>
              <Progress value={voterTurnout} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{liveData.activePollingStations}</div>
              <p className="text-gray-600">Active Polling Stations</p>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        {electionStatus === 'completed' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Election Results
              </CardTitle>
              <CardDescription>
                Final results - ready to publish to the public
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                  <div className="flex items-center mb-3">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                    <h3 className="text-lg font-semibold text-green-800">Winner Declared</h3>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-700 mb-1">Rajesh Kumar</p>
                    <p className="text-green-600">Democratic Alliance Party</p>
                    <p className="text-sm text-green-600 mt-2">45,234 votes (42.3%)</p>
                  </div>
                </div>

                <div className="text-center">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Publish Results to Public
                  </Button>
                  <p className="text-sm text-gray-500 mt-2">
                    Results will be visible to all voters once published
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}