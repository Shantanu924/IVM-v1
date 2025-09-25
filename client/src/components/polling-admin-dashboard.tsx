import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Monitor, 
  LogOut, 
  Vote, 
  Users, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Settings,
  Send,
  Lock,
  Eye,
  BarChart3,
  UserCheck,
  Fingerprint,
  Camera,
  Shield,
  Zap,
  HelpCircle,
  AlertTriangle,
  Activity,
  FileText,
  Wifi,
  Battery,
  Power,
  RotateCcw,
  Save,
  Calendar,
  MapPin
} from 'lucide-react';

interface PollingAdminDashboardProps {
  user: any;
  onLogout: () => void;
}

interface Candidate {
  id: string;
  name: string;
  party: string;
  symbol: string;
}

interface VoterSession {
  voterId: string;
  voterName: string;
  isActive: boolean;
  timeRemaining: number;
}

export function PollingAdminDashboard({ user, onLogout }: PollingAdminDashboardProps) {
  const [electionStatus, setElectionStatus] = useState<'not-started' | 'active' | 'counting' | 'completed'>('not-started');
  const [currentVoterSession, setCurrentVoterSession] = useState<VoterSession | null>(null);
  const [showVoterAuth, setShowVoterAuth] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [stationStats, setStationStats] = useState({
    totalVoters: 2500,
    votedCount: 0,
    queueCount: 12
  });
  const [isLoading, setIsLoading] = useState(false);
  const [voterCredentials, setVoterCredentials] = useState({
    aadhaar: '',
    voterId: ''
  });
  const [submissionCode, setSubmissionCode] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [voteConfirmation, setVoteConfirmation] = useState(false);
  const [evmStatus, setEvmStatus] = useState({
    battery: 87,
    network: 'connected',
    temperature: 'normal',
    lastCalibration: '2024-01-15 09:30'
  });
  const [voterQueue, setVoterQueue] = useState([
    { id: 1, name: 'Rahul Sharma', voterId: 'MUM1234567', time: '14:25', status: 'waiting' },
    { id: 2, name: 'Priya Patel', voterId: 'MUM1234568', time: '14:28', status: 'waiting' },
    { id: 3, name: 'Amit Kumar', voterId: 'MUM1234569', time: '14:30', status: 'waiting' }
  ]);

  const candidates: Candidate[] = [
    {
      id: 'C001',
      name: 'Rajesh Kumar',
      party: 'Democratic Alliance Party',
      symbol: '🌺'
    },
    {
      id: 'C002', 
      name: 'Priya Sharma',
      party: 'Progressive Unity Front',
      symbol: '🏠'
    },
    {
      id: 'C003',
      name: 'Amit Patel',
      party: 'National Development Coalition',
      symbol: '⭐'
    },
    {
      id: 'C004',
      name: 'Sunita Reddy',
      party: 'Social Justice Movement',
      symbol: '🌿'
    }
  ];

  // Removed server calls for demo purposes
  useEffect(() => {
    // Demo data is already set in state
  }, []);

  // Handle voter session timer
  useEffect(() => {
    if (currentVoterSession?.isActive && currentVoterSession.timeRemaining > 0) {
      const timer = setTimeout(() => {
        setCurrentVoterSession(prev => prev ? {
          ...prev,
          timeRemaining: prev.timeRemaining - 1
        } : null);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (currentVoterSession?.timeRemaining === 0) {
      // Auto-close session if time runs out
      setCurrentVoterSession(null);
    }
  }, [currentVoterSession]);

  // Removed fetch functions for demo purposes

  const authenticateVoter = async () => {
    setIsLoading(true);
    
    // Demo authentication - simulate verification
    setTimeout(() => {
      if (voterCredentials.aadhaar && voterCredentials.voterId) {
        // Start voter session
        setCurrentVoterSession({
          voterId: voterCredentials.voterId,
          voterName: 'Demo Voter',
          isActive: true,
          timeRemaining: 120 // 2 minutes
        });
        setShowVoterAuth(false);
        setVoterCredentials({ aadhaar: '', voterId: '' });
      } else {
        alert('Please enter both Aadhaar and Voter ID');
      }
      setIsLoading(false);
    }, 1500);
  };

  const castVote = async (candidateId: string) => {
    if (!currentVoterSession) return;

    setIsLoading(true);
    
    // Demo vote casting
    setTimeout(() => {
      // Vote cast successfully - end session and reset state
      setCurrentVoterSession(null);
      setSelectedCandidate(null);
      setVoteConfirmation(false);
      
      // Update station stats
      setStationStats(prev => ({
        ...prev,
        votedCount: prev.votedCount + 1
      }));
      
      // Remove voter from queue
      setVoterQueue(prev => prev.slice(1));
      
      alert('Vote recorded successfully on blockchain. Thank you for voting!');
      setIsLoading(false);
    }, 2000);
  };

  const submitStationData = async () => {
    setIsLoading(true);
    
    // Demo submission
    setTimeout(() => {
      if (submissionCode) {
        setShowSubmitDialog(false);
        setSubmissionCode('');
        alert('Station data submitted successfully to Election Commission.');
      } else {
        alert('Please enter a submission code');
      }
      setIsLoading(false);
    }, 1500);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const canOperateEVM = electionStatus === 'active';
  const canSubmitData = electionStatus === 'counting' || electionStatus === 'completed';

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
                {electionStatus === 'counting' && 'Counting Phase'}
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
        <Tabs defaultValue="evm" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="evm">EVM Console</TabsTrigger>
            <TabsTrigger value="queue">Voter Queue</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="evm" className="space-y-6">
            {/* Election Status Alert */}
            {!canOperateEVM && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {electionStatus === 'not-started' && 'EVM operations are disabled. Waiting for Election Commission to start the election.'}
                  {electionStatus === 'counting' && 'Voting has ended. EVM is now in counting mode. Please submit your station data.'}
                  {electionStatus === 'completed' && 'Election has been completed. Please submit final station data if not already done.'}
                </AlertDescription>
              </Alert>
            )}

            {/* EVM Status Panel */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-2 border-green-200 bg-green-50">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-green-800">{stationStats.votedCount}</div>
                      <p className="text-sm text-green-700">Votes Cast</p>
                    </div>
                    <Vote className="h-8 w-8 text-green-600" />
                  </div>
                  <Progress value={(stationStats.votedCount / stationStats.totalVoters) * 100} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 bg-blue-50">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-blue-800">{stationStats.queueCount}</div>
                      <p className="text-sm text-blue-700">In Queue</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                  <p className="text-xs text-blue-600 mt-2">Next: Rahul Sharma</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200 bg-yellow-50">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-yellow-800">{evmStatus.battery}%</div>
                      <p className="text-sm text-yellow-700">Battery</p>
                    </div>
                    <Battery className="h-8 w-8 text-yellow-600" />
                  </div>
                  <p className="text-xs text-yellow-600 mt-2">Good condition</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 bg-purple-50">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-purple-800">SECURE</div>
                      <p className="text-sm text-purple-700">Connection</p>
                    </div>
                    <Wifi className="h-8 w-8 text-purple-600" />
                  </div>
                  <p className="text-xs text-purple-600 mt-2">Encrypted link</p>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced EVM Control Panel */}
            {canOperateEVM && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Voter Authentication Panel */}
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <UserCheck className="h-5 w-5 mr-2" />
                      Voter Authentication
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!currentVoterSession ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 rounded-lg text-center">
                          <Fingerprint className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                          <h4 className="font-semibold mb-2">Ready for Verification</h4>
                          <p className="text-sm text-gray-600 mb-4">
                            Biometric and document verification required
                          </p>
                          <Button onClick={() => setShowVoterAuth(true)} size="lg" className="w-full">
                            <UserCheck className="h-4 w-4 mr-2" />
                            Start Authentication
                          </Button>
                        </div>
                        
                        <div className="space-y-2">
                          <h5 className="font-medium text-sm">Verification Steps:</h5>
                          <div className="text-xs space-y-1 text-gray-600">
                            <p>1. Scan Aadhaar QR code</p>
                            <p>2. Match biometric data</p>
                            <p>3. Verify voter registration</p>
                            <p>4. Activate voting session</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                          <div className="text-center">
                            <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                            <h4 className="font-semibold text-green-800">Voter Authenticated</h4>
                            <p className="text-green-700 font-medium">{currentVoterSession.voterName}</p>
                            <p className="text-sm text-green-600">ID: {currentVoterSession.voterId}</p>
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <Badge variant="destructive" className="text-lg px-4 py-2">
                            <Clock className="h-4 w-4 mr-2" />
                            {formatTime(currentVoterSession.timeRemaining)}
                          </Badge>
                          <p className="text-xs text-gray-500 mt-2">Session expires automatically</p>
                        </div>

                        <Button 
                          variant="outline" 
                          onClick={() => setCurrentVoterSession(null)}
                          className="w-full"
                          size="sm"
                        >
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Reset Session
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* EVM Voting Panel */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Monitor className="h-5 w-5 mr-2" />
                        Electronic Voting Machine
                      </div>
                      {currentVoterSession && (
                        <Badge variant="default" className="bg-green-600">
                          <Zap className="h-3 w-3 mr-1" />
                          ACTIVE SESSION
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription>
                      Secure digital ballot interface
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {!currentVoterSession ? (
                      <div className="text-center py-12">
                        <Lock className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-500 mb-2">Voting Locked</h3>
                        <p className="text-gray-400">
                          Authenticate voter to unlock the ballot interface
                        </p>
                      </div>
                    ) : !selectedCandidate ? (
                      <div className="space-y-4">
                        <div className="bg-blue-50 p-4 rounded-lg border">
                          <h4 className="font-semibold text-blue-800 mb-2">Select Your Candidate</h4>
                          <p className="text-sm text-blue-600">
                            Carefully review all candidates before making your selection. Your vote cannot be changed once cast.
                          </p>
                        </div>

                        <div className="grid gap-3">
                          {candidates.map((candidate) => (
                            <Card 
                              key={candidate.id}
                              className={`cursor-pointer transition-all duration-200 border-2 ${
                                selectedCandidate === candidate.id 
                                  ? 'border-blue-500 bg-blue-50 shadow-md' 
                                  : 'hover:border-blue-300 hover:shadow-sm'
                              }`}
                              onClick={() => setSelectedCandidate(candidate.id)}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-4">
                                    <div className="text-3xl p-2 bg-white rounded-lg shadow">
                                      {candidate.symbol}
                                    </div>
                                    <div>
                                      <h3 className="text-lg font-semibold">{candidate.name}</h3>
                                      <p className="text-blue-600 font-medium">{candidate.party}</p>
                                      <p className="text-xs text-gray-500">Candidate ID: {candidate.id}</p>
                                    </div>
                                  </div>
                                  <div className="flex flex-col items-end space-y-2">
                                    <Button 
                                      variant={selectedCandidate === candidate.id ? 'default' : 'outline'}
                                      size="lg"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedCandidate(candidate.id);
                                        setVoteConfirmation(true);
                                      }}
                                    >
                                      <Vote className="h-5 w-5 mr-2" />
                                      {selectedCandidate === candidate.id ? 'Selected' : 'Select'}
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>

                        {selectedCandidate && (
                          <div className="text-center pt-4">
                            <Button 
                              onClick={() => setVoteConfirmation(true)}
                              size="lg"
                              className="px-8"
                            >
                              <Vote className="h-5 w-5 mr-2" />
                              Proceed to Confirm Vote
                            </Button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* Vote Confirmation */}
                        <div className="bg-yellow-50 border-2 border-yellow-200 p-6 rounded-lg">
                          <div className="text-center">
                            <AlertTriangle className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-yellow-800 mb-2">Confirm Your Vote</h3>
                            <p className="text-yellow-700 mb-4">
                              Please verify your selection before final submission
                            </p>
                            
                            {(() => {
                              const candidate = candidates.find(c => c.id === selectedCandidate);
                              return candidate ? (
                                <div className="bg-white p-4 rounded-lg border">
                                  <div className="flex items-center justify-center space-x-4">
                                    <div className="text-4xl">{candidate.symbol}</div>
                                    <div>
                                      <h4 className="text-lg font-semibold">{candidate.name}</h4>
                                      <p className="text-blue-600">{candidate.party}</p>
                                    </div>
                                  </div>
                                </div>
                              ) : null;
                            })()}
                          </div>
                        </div>

                        <div className="flex space-x-4">
                          <Button 
                            variant="outline" 
                            onClick={() => {
                              setSelectedCandidate(null);
                              setVoteConfirmation(false);
                            }}
                            className="flex-1"
                          >
                            <RotateCcw className="h-4 w-4 mr-2" />
                            Change Selection
                          </Button>
                          <Button 
                            onClick={() => castVote(selectedCandidate!)}
                            disabled={isLoading}
                            className="flex-1 bg-green-600 hover:bg-green-700"
                          >
                            {isLoading ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            ) : (
                              <CheckCircle className="h-4 w-4 mr-2" />
                            )}
                            {isLoading ? 'Recording Vote...' : 'Cast Vote'}
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Data Submission */}
            {canSubmitData && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Send className="h-5 w-5 mr-2" />
                    Submit Station Data
                  </CardTitle>
                  <CardDescription>
                    Submit final vote count to Election Commission
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-4">
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <BarChart3 className="h-12 w-12 text-orange-600 mx-auto mb-2" />
                      <p className="text-gray-700">
                        <strong>Final Vote Count:</strong> {stationStats.votedCount} votes
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        Submit this data to the Election Commission for central counting.
                      </p>
                    </div>
                    <Button onClick={() => setShowSubmitDialog(true)} size="lg">
                      <Send className="h-5 w-5 mr-2" />
                      Submit to Election Commission
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="queue" className="space-y-6">
            {/* Voter Queue Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Voter Queue Management
                </CardTitle>
                <CardDescription>
                  Monitor and manage voters waiting to cast their votes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{voterQueue.length}</div>
                      <p className="text-blue-800">Voters in Queue</p>
                      <p className="text-xs text-blue-600 mt-1">Est. wait: 15 min</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">2.3</div>
                      <p className="text-green-800">Avg Vote Time (min)</p>
                      <p className="text-xs text-green-600 mt-1">Within target</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">27</div>
                      <p className="text-purple-800">Completed Today</p>
                      <p className="text-xs text-purple-600 mt-1">Since 7:00 AM</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Current Queue</h4>
                    {voterQueue.map((voter, index) => (
                      <div key={voter.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline">#{index + 1}</Badge>
                          <div>
                            <p className="font-medium">{voter.name}</p>
                            <p className="text-sm text-gray-600">ID: {voter.voterId}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Joined: {voter.time}</p>
                          <Badge variant={voter.status === 'waiting' ? 'secondary' : 'default'}>
                            {voter.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full">
                    <UserCheck className="h-4 w-4 mr-2" />
                    Call Next Voter
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            {/* Station Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Station Reports
                </CardTitle>
                <CardDescription>
                  Generate and view polling station reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Current Statistics</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>Total Registered Voters:</span>
                        <span className="font-medium">{stationStats.totalVoters}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Votes Cast:</span>
                        <span className="font-medium text-green-600">{stationStats.votedCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Turnout Percentage:</span>
                        <span className="font-medium">{((stationStats.votedCount / stationStats.totalVoters) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Average Vote Time:</span>
                        <span className="font-medium">2.3 minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Peak Hour:</span>
                        <span className="font-medium">11:00 AM - 12:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Station Officer:</span>
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Hourly Breakdown</h4>
                    <div className="space-y-2">
                      {[
                        { hour: '07:00-08:00', votes: 23 },
                        { hour: '08:00-09:00', votes: 45 },
                        { hour: '09:00-10:00', votes: 67 },
                        { hour: '10:00-11:00', votes: 89 },
                        { hour: '11:00-12:00', votes: 134 },
                        { hour: '12:00-13:00', votes: 98 },
                        { hour: '13:00-14:00', votes: 76 }
                      ].map((period, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <span className="text-sm w-24">{period.hour}</span>
                          <Progress value={(period.votes / 134) * 100} className="flex-1" />
                          <span className="text-sm w-12 text-right">{period.votes}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button variant="outline">
                    <Save className="h-4 w-4 mr-2" />
                    Export Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            {/* System Diagnostics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  System Diagnostics
                </CardTitle>
                <CardDescription>
                  EVM hardware and software status monitoring
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Hardware Status</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center">
                          <Battery className="h-5 w-5 text-green-600 mr-3" />
                          <span>Battery Level</span>
                        </div>
                        <Badge variant="default">{evmStatus.battery}%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center">
                          <Wifi className="h-5 w-5 text-green-600 mr-3" />
                          <span>Network Connection</span>
                        </div>
                        <Badge variant="default">Connected</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center">
                          <Activity className="h-5 w-5 text-green-600 mr-3" />
                          <span>System Temperature</span>
                        </div>
                        <Badge variant="default">Normal</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center">
                          <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                          <span>Last Calibration</span>
                        </div>
                        <span className="text-sm text-blue-700">{evmStatus.lastCalibration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Security Status</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center">
                          <Shield className="h-5 w-5 text-green-600 mr-3" />
                          <span>Encryption</span>
                        </div>
                        <Badge variant="default">AES-256</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center">
                          <Lock className="h-5 w-5 text-green-600 mr-3" />
                          <span>Tamper Seal</span>
                        </div>
                        <Badge variant="default">Intact</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center">
                          <Eye className="h-5 w-5 text-green-600 mr-3" />
                          <span>Audit Log</span>
                        </div>
                        <Badge variant="default">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center">
                          <MapPin className="h-5 w-5 text-blue-600 mr-3" />
                          <span>GPS Location</span>
                        </div>
                        <span className="text-sm text-blue-700">Verified</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <Button variant="outline">
                    <Activity className="h-4 w-4 mr-2" />
                    Run Diagnostics
                  </Button>
                  <Button variant="outline">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Calibrate System
                  </Button>
                  <Button variant="outline">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Technical Support
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Station Information */}
            <Card>
              <CardHeader>
                <CardTitle>Station Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Station ID:</span>
                      <span className="font-medium">{user.stationId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Station Name:</span>
                      <span className="font-medium">{user.stationName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Constituency:</span>
                      <span className="font-medium">Mumbai North - 161</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ward:</span>
                      <span className="font-medium">Ward 15</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">EVM Serial:</span>
                      <span className="font-mono">EVM2024-MUM-161-007</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Presiding Officer:</span>
                      <span className="font-medium">{user.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Session Start:</span>
                      <span className="font-medium">07:00 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Session End:</span>
                      <span className="font-medium">06:00 PM</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Voter Authentication Dialog */}
      <Dialog open={showVoterAuth} onOpenChange={setShowVoterAuth}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Voter Authentication</DialogTitle>
            <DialogDescription>
              Enter voter credentials to verify eligibility
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="aadhaar">Aadhaar Number</Label>
              <Input
                id="aadhaar"
                placeholder="1234-5678-9012"
                value={voterCredentials.aadhaar}
                onChange={(e) => setVoterCredentials(prev => ({ ...prev, aadhaar: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="voterId">Voter ID</Label>
              <Input
                id="voterId"
                placeholder="ABC1234567"
                value={voterCredentials.voterId}
                onChange={(e) => setVoterCredentials(prev => ({ ...prev, voterId: e.target.value }))}
              />
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setShowVoterAuth(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={authenticateVoter} disabled={isLoading} className="flex-1">
                {isLoading ? 'Verifying...' : 'Authenticate'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Data Submission Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Station Data</DialogTitle>
            <DialogDescription>
              Enter submission code to securely transmit vote count
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p><strong>Station:</strong> {user.stationName}</p>
              <p><strong>Total Votes:</strong> {stationStats.votedCount}</p>
              <p><strong>Submission Time:</strong> {new Date().toLocaleString()}</p>
            </div>
            <div>
              <Label htmlFor="submissionCode">Secure Submission Code</Label>
              <Input
                id="submissionCode"
                type="password"
                placeholder="Enter code provided by Election Commission"
                value={submissionCode}
                onChange={(e) => setSubmissionCode(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">Demo code: SUBMIT2024</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setShowSubmitDialog(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={submitStationData} disabled={isLoading || !submissionCode} className="flex-1">
                {isLoading ? 'Submitting...' : 'Submit Data'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}