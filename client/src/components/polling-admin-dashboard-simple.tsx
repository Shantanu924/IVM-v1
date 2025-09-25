import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Monitor, 
  LogOut, 
  Vote, 
  Users, 
  CheckCircle, 
  AlertCircle,
  UserCheck,
  Activity
} from 'lucide-react';

interface PollingAdminDashboardProps {
  user: any;
  onLogout: () => void;
}

export function PollingAdminDashboard({ user, onLogout }: PollingAdminDashboardProps) {
  const [electionStatus] = useState<'not-started' | 'active' | 'counting' | 'completed'>('active');
  const [currentVoterSession, setCurrentVoterSession] = useState<any>(null);

  // Demo station stats
  const stationStats = {
    totalVoters: 850,
    votedCount: 523,
    queueLength: 12,
    evmStatus: 'operational' as const
  };

  const voterTurnout = (stationStats.votedCount / stationStats.totalVoters) * 100;

  const startVoterSession = () => {
    setCurrentVoterSession({
      voterId: 'DEMO123',
      voterName: 'Demo Voter',
      isActive: true,
      timeRemaining: 120
    });
  };

  const endSession = () => {
    setCurrentVoterSession(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Monitor className="h-8 w-8 text-orange-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold">EVM Control Station</h1>
                <p className="text-gray-600">{user.stationName} - {user.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge 
                variant={electionStatus === 'active' ? 'default' : 'secondary'}
                className="text-sm"
              >
                {electionStatus === 'not-started' && 'Election Not Started'}
                {electionStatus === 'active' && 'Election Active'}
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
        {/* Station Status */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{stationStats.totalVoters}</div>
              <p className="text-gray-600">Total Voters</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{stationStats.votedCount}</div>
              <p className="text-gray-600">Votes Cast</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{voterTurnout.toFixed(1)}%</div>
              <p className="text-gray-600">Turnout</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">{stationStats.queueLength}</div>
              <p className="text-gray-600">Queue Length</p>
            </CardContent>
          </Card>
        </div>

        {/* EVM Status */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Monitor className="h-5 w-5 mr-2" />
              EVM Machine Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-semibold text-green-800">EVM Operational</p>
                  <p className="text-sm text-green-600">All systems functioning normally</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-100 text-green-700">
                Ready for Voting
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Voter Authentication */}
        {!currentVoterSession ? (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="h-5 w-5 mr-2" />
                Voter Authentication
              </CardTitle>
              <CardDescription>
                Verify voter credentials to begin voting session
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Ready to authenticate next voter. Please verify Aadhaar and Voter ID before starting the session.
                  </AlertDescription>
                </Alert>
                <Button 
                  onClick={startVoterSession}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  disabled={electionStatus !== 'active'}
                >
                  Start Voter Authentication
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Vote className="h-5 w-5 mr-2" />
                Active Voting Session
              </CardTitle>
              <CardDescription>
                Voter: {currentVoterSession.voterName} | Time Remaining: 2:00
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert className="border-blue-200 bg-blue-50">
                  <Activity className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Voting in Progress:</strong> Please guide the voter through the EVM interface. Session will auto-expire in 2 minutes.
                  </AlertDescription>
                </Alert>
                
                <div className="text-center space-y-4">
                  <p className="text-lg font-semibold">EVM Interface Active</p>
                  <p className="text-gray-600">Voter is selecting their candidate on the EVM machine</p>
                  
                  <div className="flex space-x-4 justify-center">
                    <Button 
                      onClick={endSession}
                      variant="outline"
                    >
                      End Session
                    </Button>
                    <Button 
                      onClick={endSession}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Vote Cast Successfully
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Station Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Station Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Voting Progress</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{stationStats.votedCount} / {stationStats.totalVoters}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${voterTurnout}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600">
                    {voterTurnout.toFixed(1)}% of registered voters have cast their votes
                  </p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3">Station Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Station ID:</span>
                    <span>{user.stationId || 'ST001'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Admin:</span>
                    <span>{user.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">EVM Status:</span>
                    <Badge variant="outline" className="bg-green-100 text-green-700">
                      Operational
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Updated:</span>
                    <span>{new Date().toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}