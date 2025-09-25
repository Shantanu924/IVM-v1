import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  User, 
  LogOut, 
  Vote, 
  CheckCircle, 
  Clock, 
  Receipt, 
  Shield,
  AlertCircle,
  Bell,
  UserPlus,
  Link as LinkIcon,
  Lock,
  MapPin,
  Calendar,
  BarChart3,
  FileText,
  Eye,
  Award
} from 'lucide-react';

interface VoterDashboardProps {
  user: any;
  onLogout: () => void;
}

export function VoterDashboard({ user, onLogout }: VoterDashboardProps) {
  const [hasVoted, setHasVoted] = useState(true); // Assuming user has voting history
  const [voteReceipt, setVoteReceipt] = useState('0x7a8c9b4e5f123456789abcdef0123456789abcdef');
  const [electionStatus, setElectionStatus] = useState<'not-started' | 'active' | 'counting' | 'completed'>('completed');
  const [isLoading, setIsLoading] = useState(false);
  const [resultsPublished, setResultsPublished] = useState(true); // Results published by commissioner
  const [votingHistory, setVotingHistory] = useState([
    {
      id: 1,
      election: '2024 General Elections',
      date: '2024-04-15',
      time: '11:30 AM',
      location: 'Bandra Community Center',
      receipt: '0x7a8c9b4e5f123456789abcdef0123456789abcdef',
      status: 'confirmed'
    },
    {
      id: 2,
      election: '2023 State Assembly Elections',
      date: '2023-11-20',
      time: '2:15 PM',
      location: 'St. Andrew\'s School',
      receipt: '0x8b9c0d1e2f234567890bcdef0123456789bcdef0',
      status: 'confirmed'
    }
  ]);
  const [newVoterApplication, setNewVoterApplication] = useState({
    name: '',
    aadhaar: '',
    address: '',
    phone: '',
    email: ''
  });

  // Removed server calls for demo purposes

  const getElectionStatusMessage = () => {
    switch (electionStatus) {
      case 'not-started':
        return 'Election has not started yet. You will be notified when voting begins.';
      case 'active':
        return hasVoted 
          ? 'Your vote has been recorded. Thank you for participating!' 
          : 'Election is currently active. Please visit your assigned polling station to vote.';
      case 'counting':
        return 'Voting has ended. Vote counting is in progress.';
      case 'completed':
        return 'Election has been completed. Results have been declared.';
      default:
        return 'Loading election status...';
    }
  };

  const getElectionStatusVariant = () => {
    switch (electionStatus) {
      case 'active':
        return hasVoted ? 'default' : 'destructive';
      case 'completed':
        return 'default';
      default:
        return 'secondary';
    }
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
        <Alert variant={getElectionStatusVariant()} className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Election Status:</strong> {getElectionStatusMessage()}
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="history" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="history">Voting History</TabsTrigger>
            <TabsTrigger value="profile">My Profile</TabsTrigger>
            <TabsTrigger value="apply">Apply for Voter ID</TabsTrigger>
            <TabsTrigger value="results">Election Results</TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-6">

            {/* Voting History */}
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
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{vote.date} at {vote.time}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{vote.location}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Receipt className="h-4 w-4 mr-2" />
                          <span className="font-mono text-xs">{vote.receipt.substring(0, 16)}...</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {votingHistory.length === 0 && (
                    <div className="text-center py-8">
                      <Vote className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No voting history found</p>
                      <p className="text-sm text-gray-400">Your voting participation will appear here</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            {/* Personal Information */}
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
                        <span className="text-gray-600">Aadhaar Number:</span>
                        <span className="font-medium">{user.aadhaar}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Voter ID:</span>
                        <span className="font-medium">{user.voterId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date of Birth:</span>
                        <span className="font-medium">January 15, 1990</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Gender:</span>
                        <span className="font-medium">Male</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4">Voting Details</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Constituency:</span>
                        <span className="font-medium">Mumbai North - 161</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Polling Station:</span>
                        <span className="font-medium">Bandra Community Center</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Address:</span>
                        <span className="font-medium">Hill Road, Bandra (W), Mumbai</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Registration Date:</span>
                        <span className="font-medium">March 12, 2018</span>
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

          <TabsContent value="apply" className="space-y-6">
            {/* New Voter Registration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserPlus className="h-5 w-5 mr-2" />
                  Apply for Voter ID
                </CardTitle>
                <CardDescription>
                  Help eligible citizens (18+) apply for voter registration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-4">Application Form</h4>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="Enter full name as per Aadhaar"
                          value={newVoterApplication.name}
                          onChange={(e) => setNewVoterApplication(prev => ({...prev, name: e.target.value}))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="aadhaar">Aadhaar Number</Label>
                        <Input
                          id="aadhaar"
                          placeholder="Enter 12-digit Aadhaar number"
                          value={newVoterApplication.aadhaar}
                          onChange={(e) => setNewVoterApplication(prev => ({...prev, aadhaar: e.target.value}))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="address">Address</Label>
                        <Input
                          id="address"
                          placeholder="Enter complete address"
                          value={newVoterApplication.address}
                          onChange={(e) => setNewVoterApplication(prev => ({...prev, address: e.target.value}))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          placeholder="Enter mobile number"
                          value={newVoterApplication.phone}
                          onChange={(e) => setNewVoterApplication(prev => ({...prev, phone: e.target.value}))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          placeholder="Enter email address"
                          value={newVoterApplication.email}
                          onChange={(e) => setNewVoterApplication(prev => ({...prev, email: e.target.value}))}
                        />
                      </div>
                      <Button className="w-full">
                        <FileText className="h-4 w-4 mr-2" />
                        Submit Application
                      </Button>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4">Requirements & Process</h4>
                    <div className="space-y-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-2">Eligibility Criteria</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Must be 18 years or older</li>
                          <li>• Indian citizen with valid Aadhaar</li>
                          <li>• Resident of the constituency</li>
                          <li>• Not registered elsewhere</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-2">Application Process</h5>
                        <ol className="text-sm text-green-700 space-y-1">
                          <li>1. Fill the online application form</li>
                          <li>2. Upload required documents</li>
                          <li>3. Biometric verification at center</li>
                          <li>4. Receive Voter ID within 30 days</li>
                        </ol>
                      </div>
                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-2">Required Documents</h5>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          <li>• Aadhaar Card (mandatory)</li>
                          <li>• Address proof document</li>
                          <li>• Recent passport-size photograph</li>
                          <li>• Age proof (if needed)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            {/* Election Results */}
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

                    <div className="grid grid-cols-1 gap-4">
                      {[
                        { name: 'Rajesh Kumar', party: 'Democratic Alliance Party', votes: 87453, percentage: 42.3, winner: true },
                        { name: 'Priya Sharma', party: 'Progressive Unity Front', votes: 73291, percentage: 35.4, winner: false },
                        { name: 'Amit Patel', party: 'National Development Coalition', votes: 28547, percentage: 13.8, winner: false },
                        { name: 'Sunita Reddy', party: 'Social Justice Movement', votes: 17209, percentage: 8.5, winner: false }
                      ].map((candidate, index) => (
                        <div key={index} className={`p-4 rounded-lg border-2 ${candidate.winner ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className={`font-semibold ${candidate.winner ? 'text-green-800' : 'text-gray-800'}`}>
                                {candidate.name} {candidate.winner && '👑'}
                              </p>
                              <p className={`text-sm ${candidate.winner ? 'text-green-600' : 'text-gray-600'}`}>
                                {candidate.party}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className={`font-bold ${candidate.winner ? 'text-green-700' : 'text-gray-700'}`}>
                                {candidate.votes.toLocaleString()} votes
                              </p>
                              <p className={`text-sm ${candidate.winner ? 'text-green-600' : 'text-gray-600'}`}>
                                {candidate.percentage}%
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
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
                    <Eye className="h-5 w-5 mr-2" />
                    Election Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Results Not Yet Published</h3>
                    <p className="text-gray-600 mb-4">
                      The Election Commissioner has not published the official results yet.
                    </p>
                    <p className="text-sm text-gray-500">
                      Results will be displayed here once officially declared by the Election Commission.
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