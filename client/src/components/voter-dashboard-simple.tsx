import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  User, 
  LogOut, 
  Vote, 
  CheckCircle, 
  AlertCircle,
  Calendar,
  MapPin,
  Award,
  BarChart3
} from 'lucide-react';

interface VoterDashboardProps {
  user: any;
  onLogout: () => void;
}

export function VoterDashboard({ user, onLogout }: VoterDashboardProps) {
  const hasVoted = true;
  const electionStatus = 'completed';
  const resultsPublished = true;

  const votingHistory = [
    {
      id: 1,
      election: '2024 General Elections',
      date: '2024-04-15',
      time: '11:30 AM',
      location: 'Bandra Community Center',
      status: 'confirmed'
    }
  ];

  const getElectionStatusMessage = () => {
    return 'Election has been completed. Results have been declared.';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <User className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold">Voter Portal</h1>
                <p className="text-gray-600">Welcome, {user.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge 
                variant={hasVoted ? 'default' : 'secondary'}
                className="text-sm"
              >
                {hasVoted ? 'Vote Cast' : 'Eligible to Vote'}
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
        {/* Election Status Alert */}
        <Alert variant="default" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Election Status:</strong> {getElectionStatusMessage()}
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="history" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="history">Voting History</TabsTrigger>
            <TabsTrigger value="profile">My Profile</TabsTrigger>
            <TabsTrigger value="results">Election Results</TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Vote className="h-5 w-5 mr-2" />
                  My Voting History
                </CardTitle>
                <CardDescription>
                  Complete record of your voting participation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {votingHistory.map((vote) => (
                    <div key={vote.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-gray-900">{vote.election}</h4>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {vote.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{vote.date} at {vote.time}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{vote.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Voter Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-4">Personal Details</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Full Name:</span>
                        <span className="font-medium">{user.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Voter ID:</span>
                        <span className="font-medium">{user.voterId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Constituency:</span>
                        <span className="font-medium">Mumbai North - 161</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4">Voting Details</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Polling Station:</span>
                        <span className="font-medium">Bandra Community Center</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Elections Voted:</span>
                        <span className="font-medium">{votingHistory.length}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            {resultsPublished ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    2024 General Election Results
                  </CardTitle>
                  <CardDescription>
                    Official results published by Election Commissioner
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                      <div className="flex items-center mb-3">
                        <Award className="h-6 w-6 text-green-600 mr-2" />
                        <h3 className="text-lg font-semibold text-green-800">Winner Declared</h3>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-700 mb-1">Rajesh Kumar</p>
                        <p className="text-green-600">Democratic Alliance Party</p>
                        <p className="text-sm text-green-600 mt-2">Mumbai North - 161 Constituency</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <p className="text-2xl font-bold text-blue-700">206,500</p>
                        <p className="text-sm text-blue-600">Total Votes Cast</p>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <p className="text-2xl font-bold text-purple-700">73.2%</p>
                        <p className="text-sm text-purple-600">Voter Turnout</p>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <p className="text-2xl font-bold text-orange-700">45</p>
                        <p className="text-sm text-orange-600">Polling Stations</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Election Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Results Not Yet Published</h3>
                    <p className="text-gray-600">
                      Results will be displayed here once officially declared.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}