import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Shield, 
  LogOut, 
  Play, 
  Square, 
  Users, 
  BarChart3, 
  Activity, 
  MapPin,
  ChevronRight,
  Link,
  CheckCircle,
  AlertTriangle,
  Clock,
  Settings,
  UserPlus,
  Calendar,
  TrendingUp,
  AlertOctagon,
  Download,
  FileText,
  Monitor,
  Globe,
  Bell,
  Database,
  Eye,
  Target,
  Zap
} from 'lucide-react';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
}

interface ElectionData {
  division: string;
  states: {
    name: string;
    districts: {
      name: string;
      tehsils: {
        name: string;
        wards: {
          name: string;
          centers: {
            id: string;
            name: string;
            totalVoters: number;
            votedCount: number;
            status: 'active' | 'inactive' | 'completed';
          }[];
        }[];
      }[];
    }[];
  }[];
}

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [electionStatus, setElectionStatus] = useState<'not-started' | 'active' | 'counting' | 'completed'>('not-started');
  const [expandedNode, setExpandedNode] = useState<string>('');
  const [liveData, setLiveData] = useState({
    totalVoters: 150000,
    votedCount: 0,
    activePollingStations: 45,
    completedStations: 8
  });
  const [auditTrail, setAuditTrail] = useState<any[]>([]);
  const [candidateResults, setCandidateResults] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showElectionSetup, setShowElectionSetup] = useState(false);
  const [showCandidateDialog, setShowCandidateDialog] = useState(false);
  const [candidates, setCandidates] = useState([
    { id: 'C001', name: 'Rajesh Kumar', party: 'Democratic Alliance Party', symbol: '🌺', profileImage: '' },
    { id: 'C002', name: 'Priya Sharma', party: 'Progressive Unity Front', symbol: '🏠', profileImage: '' },
    { id: 'C003', name: 'Amit Patel', party: 'National Development Coalition', symbol: '⭐', profileImage: '' },
    { id: 'C004', name: 'Sunita Reddy', party: 'Social Justice Movement', symbol: '🌿', profileImage: '' }
  ]);
  const [newCandidate, setNewCandidate] = useState({ name: '', party: '', symbol: '', profileImage: '' });
  const [electionConfig, setElectionConfig] = useState({
    name: '2024 General Elections',
    description: 'National Parliamentary Elections for the 18th Lok Sabha',
    startDate: '',
    endDate: '',
    constituency: 'Mumbai North - 161'
  });
  const [realTimeAlerts, setRealTimeAlerts] = useState([
    { id: 1, type: 'info', message: 'Fergusson College polling station at 95% capacity', timestamp: '14:32' },
    { id: 2, type: 'warning', message: 'EVM malfunction reported at Station C007', timestamp: '14:28' },
    { id: 3, type: 'success', message: 'High voter turnout in Bandra ward (78%)', timestamp: '14:25' }
  ]);
  const [serverOnline, setServerOnline] = useState(true);

  // Initialize demo data on component mount
  useEffect(() => {
    initializeDemoData();
  }, []);

  // Update live data when election is active (demo mode)
  useEffect(() => {
    if (electionStatus === 'active') {
      const interval = setInterval(() => {
        // Simulate live data updates
        setLiveData(prev => ({
          ...prev,
          votedCount: Math.min(prev.votedCount + Math.floor(Math.random() * 5), prev.totalVoters)
        }));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [electionStatus]);

  // Demo functions - no server calls needed
  const initializeDemoData = () => {
    setServerOnline(true);
    
    // Initialize demo audit trail
    setAuditTrail([
      {
        id: 'tx001',
        type: 'vote_cast',
        timestamp: '2024-04-15T14:30:21Z',
        blockHash: '0x8a7b9c4e5f123456789abcdef0123456789abcdef',
        voterHash: '0x9b8c7d6e5f234567890bcdef0123456789bcdef0',
        station: 'Station C001'
      },
      {
        id: 'tx002',
        type: 'vote_cast',
        timestamp: '2024-04-15T14:31:45Z',
        blockHash: '0x7c8b9a4e5f234567890bcdef0123456789bcdef1',
        voterHash: '0x8c7b6d5e4f345678901cdef0123456789cdef01',
        station: 'Station C002'
      }
    ]);

    // Initialize demo candidate results
    setCandidateResults({
      'C001': 45234,
      'C002': 38921,
      'C003': 28456,
      'C004': 15389
    });
  };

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

  // Mock election hierarchy data
  const electionData: ElectionData = {
    division: "Central Division",
    states: [
      {
        name: "Maharashtra",
        districts: [
          {
            name: "Mumbai",
            tehsils: [
              {
                name: "Bandra",
                wards: [
                  {
                    name: "Ward 15",
                    centers: [
                      { id: "C001", name: "Bandra Community Center", totalVoters: 2500, votedCount: 890, status: 'active' },
                      { id: "C002", name: "St. Andrew's School", totalVoters: 3200, votedCount: 1245, status: 'active' }
                    ]
                  }
                ]
              }
            ]
          },
          {
            name: "Pune",
            tehsils: [
              {
                name: "Deccan",
                wards: [
                  {
                    name: "Ward 8",
                    centers: [
                      { id: "C003", name: "Fergusson College", totalVoters: 4100, votedCount: 3890, status: 'completed' },
                      { id: "C004", name: "Model School", totalVoters: 2800, votedCount: 945, status: 'active' }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  };

  const toggleExpansion = (nodeId: string) => {
    setExpandedNode(expandedNode === nodeId ? '' : nodeId);
  };

  const voterTurnout = (liveData.votedCount / liveData.totalVoters) * 100;

  // Calculate candidate results with names
  const candidateInfo = {
    'C001': { name: 'Rajesh Kumar', party: 'Democratic Alliance Party' },
    'C002': { name: 'Priya Sharma', party: 'Progressive Unity Front' },
    'C003': { name: 'Amit Patel', party: 'National Development Coalition' },
    'C004': { name: 'Sunita Reddy', party: 'Social Justice Movement' }
  };

  const candidateResultsArray = Object.entries(candidateResults).map(([candidateId, votes]) => ({
    id: candidateId,
    name: candidateInfo[candidateId as keyof typeof candidateInfo]?.name || 'Unknown',
    party: candidateInfo[candidateId as keyof typeof candidateInfo]?.party || 'Unknown',
    votes: votes as number,
    percentage: liveData.votedCount > 0 ? ((votes as number / liveData.votedCount) * 100) : 0
  })).sort((a, b) => b.votes - a.votes);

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
        {/* Server Offline Alert */}
        {!serverOnline && (
          <Alert className="border-2 border-red-200 bg-red-50 mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Server Connection Lost:</strong> Unable to connect to the election server. The system is operating in offline mode with cached data. Some features may be limited.
            </AlertDescription>
          </Alert>
        )}
        
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="setup">Election Setup</TabsTrigger>
            <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Quick Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                      <p className="text-sm text-green-600 mt-1">{liveData.activePollingStations} stations active</p>
                    </div>
                    <Monitor className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 bg-purple-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-purple-800">Security Status</h3>
                      <p className="text-sm text-purple-600 mt-1">All systems secure</p>
                    </div>
                    <Shield className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Election Status Alert */}
            {electionStatus === 'active' && (
              <Alert className="border-2 border-orange-200 bg-orange-50">
                <Zap className="h-4 w-4" />
                <AlertDescription>
                  <strong>Election Live:</strong> Voting is currently in progress across all polling stations. Real-time monitoring is active.
                </AlertDescription>
              </Alert>
            )}

            {/* Live Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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

            {/* Election Hierarchy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Election Hierarchy
                </CardTitle>
                <CardDescription>
                  Navigate through the administrative structure
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                    <div className="h-2 w-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="font-semibold">{electionData.division}</span>
                  </div>
                  
                  {electionData.states.map((state, stateIndex) => (
                    <div key={stateIndex} className="ml-4">
                      <div 
                        className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer"
                        onClick={() => toggleExpansion(`state-${stateIndex}`)}
                      >
                        <ChevronRight className={`h-4 w-4 mr-2 transform transition-transform ${
                          expandedNode === `state-${stateIndex}` ? 'rotate-90' : ''
                        }`} />
                        <span className="font-medium">{state.name}</span>
                      </div>
                      
                      {expandedNode === `state-${stateIndex}` && (
                        <div className="ml-6 space-y-1">
                          {state.districts.map((district, districtIndex) => (
                            <div key={districtIndex}>
                              <div 
                                className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer"
                                onClick={() => toggleExpansion(`district-${stateIndex}-${districtIndex}`)}
                              >
                                <ChevronRight className={`h-4 w-4 mr-2 transform transition-transform ${
                                  expandedNode === `district-${stateIndex}-${districtIndex}` ? 'rotate-90' : ''
                                }`} />
                                <span>{district.name}</span>
                              </div>
                              
                              {expandedNode === `district-${stateIndex}-${districtIndex}` && (
                                <div className="ml-6 space-y-1">
                                  {district.tehsils.map((tehsil, tehsilIndex) => (
                                    <div key={tehsilIndex}>
                                      <div className="p-2 text-sm text-gray-600">
                                        📍 {tehsil.name}
                                      </div>
                                      {tehsil.wards.map((ward, wardIndex) => (
                                        <div key={wardIndex} className="ml-4">
                                          <div className="p-1 text-sm font-medium">{ward.name}</div>
                                          {ward.centers.map((center) => (
                                            <div key={center.id} className="ml-4 p-2 bg-gray-50 rounded mb-2">
                                              <div className="flex items-center justify-between">
                                                <span className="text-sm">{center.name}</span>
                                                <Badge 
                                                  variant={center.status === 'active' ? 'default' : 
                                                          center.status === 'completed' ? 'secondary' : 'outline'}
                                                >
                                                  {center.status}
                                                </Badge>
                                              </div>
                                              <div className="text-xs text-gray-600 mt-1">
                                                {center.votedCount}/{center.totalVoters} votes cast
                                                ({((center.votedCount/center.totalVoters)*100).toFixed(1)}%)
                                              </div>
                                              <Progress 
                                                value={(center.votedCount/center.totalVoters)*100} 
                                                className="mt-1 h-2"
                                              />
                                            </div>
                                          ))}
                                        </div>
                                      ))}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="setup" className="space-y-6">
            {/* Election Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Election Configuration
                </CardTitle>
                <CardDescription>
                  Configure election parameters and candidates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Basic Information</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Election Name</Label>
                        <Input 
                          value={electionConfig.name}
                          onChange={(e) => setElectionConfig(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g., 2024 General Elections"
                        />
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea 
                          value={electionConfig.description}
                          onChange={(e) => setElectionConfig(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Describe the election purpose"
                        />
                      </div>
                      <div>
                        <Label>Constituency</Label>
                        <Input 
                          value={electionConfig.constituency}
                          onChange={(e) => setElectionConfig(prev => ({ ...prev, constituency: e.target.value }))}
                          placeholder="e.g., Mumbai North - 161"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Schedule</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Start Date & Time</Label>
                        <Input 
                          type="datetime-local"
                          value={electionConfig.startDate}
                          onChange={(e) => setElectionConfig(prev => ({ ...prev, startDate: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label>End Date & Time</Label>
                        <Input 
                          type="datetime-local"
                          value={electionConfig.endDate}
                          onChange={(e) => setElectionConfig(prev => ({ ...prev, endDate: e.target.value }))}
                        />
                      </div>
                      <Alert>
                        <Calendar className="h-4 w-4" />
                        <AlertDescription>
                          Standard polling hours: 7:00 AM to 6:00 PM
                        </AlertDescription>
                      </Alert>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Save Configuration
                  </Button>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Settings
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Candidate Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Candidate Management
                  </div>
                  <Button onClick={() => setShowCandidateDialog(true)}>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add Candidate
                  </Button>
                </CardTitle>
                <CardDescription>
                  Manage candidates participating in the election
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {candidates.map((candidate, index) => (
                    <div key={candidate.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-3xl">{candidate.symbol}</div>
                        <div>
                          <h4 className="font-semibold">{candidate.name}</h4>
                          <p className="text-sm text-blue-600">{candidate.party}</p>
                          <p className="text-xs text-gray-500">Candidate ID: {candidate.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={index < 4 ? 'default' : 'secondary'}>
                          {index < 4 ? 'Registered' : 'Pending'}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Polling Station Network */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Polling Station Network
                </CardTitle>
                <CardDescription>
                  Overview of all registered polling stations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">53</div>
                    <p className="text-blue-800">Total Stations</p>
                    <p className="text-xs text-blue-600 mt-1">Across 12 wards</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">47</div>
                    <p className="text-green-800">Ready Stations</p>
                    <p className="text-xs text-green-600 mt-1">EVM configured</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">6</div>
                    <p className="text-orange-800">Pending Setup</p>
                    <p className="text-xs text-orange-600 mt-1">Requires attention</p>
                  </div>
                </div>
                
                <div className="mt-4">
                  <Button variant="outline" className="w-full">
                    <Target className="h-4 w-4 mr-2" />
                    View Detailed Station Map
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            {/* System Status */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-2 border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-green-600">ONLINE</div>
                      <p className="text-sm text-green-700">System Status</p>
                    </div>
                    <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{liveData.activePollingStations}</div>
                  <p className="text-gray-600">Active Stations</p>
                  <p className="text-xs text-blue-600 mt-1">↑ 2 more since last hour</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-orange-600">127</div>
                  <p className="text-gray-600">Votes/Minute</p>
                  <p className="text-xs text-green-600 mt-1">↑ 15% from peak avg</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-red-600">2</div>
                  <p className="text-gray-600">Issues Reported</p>
                  <p className="text-xs text-gray-500 mt-1">Low priority</p>
                </CardContent>
              </Card>
            </div>

            {/* Real-time Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Real-time Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {realTimeAlerts.map((alert) => (
                    <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                      alert.type === 'success' ? 'bg-green-50 border-green-500' :
                      alert.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                      'bg-blue-50 border-blue-500'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {alert.type === 'success' && <CheckCircle className="h-4 w-4 text-green-600 mr-2" />}
                          {alert.type === 'warning' && <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />}
                          {alert.type === 'info' && <Activity className="h-4 w-4 text-blue-600 mr-2" />}
                          <span className="text-sm">{alert.message}</span>
                        </div>
                        <span className="text-xs text-gray-500">{alert.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Live Activity Feed */}
              <Card>
                <CardHeader>
                  <CardTitle>Live Activity Feed</CardTitle>
                  <CardDescription>Recent voting activity across all stations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {[
                      { time: '14:35', station: 'Bandra Community Center', action: 'Vote cast', voter: 'V-2891' },
                      { time: '14:34', station: 'Model School', action: 'Voter authenticated', voter: 'V-2890' },
                      { time: '14:33', station: 'Fergusson College', action: 'Vote cast', voter: 'V-2889' },
                      { time: '14:33', station: 'St. Andrew\'s School', action: 'Vote cast', voter: 'V-2888' },
                      { time: '14:32', station: 'Government High School', action: 'Session started', voter: 'V-2887' },
                      { time: '14:31', station: 'Bandra Community Center', action: 'Vote cast', voter: 'V-2886' },
                      { time: '14:30', station: 'Model School', action: 'Vote cast', voter: 'V-2885' }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                        <div className="flex items-center">
                          <div className="h-2 w-2 bg-green-500 rounded-full mr-3"></div>
                          <div>
                            <span className="text-sm font-medium">{activity.action}</span>
                            <p className="text-xs text-gray-600">{activity.station}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500">{activity.time}</div>
                          <div className="text-xs text-blue-600">{activity.voter}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                  <CardDescription>Station-wise voting progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'Fergusson College', voted: 3890, total: 4100, efficiency: 95 },
                      { name: 'St. Andrew\'s School', voted: 1245, total: 3200, efficiency: 85 },
                      { name: 'Model School', voted: 945, total: 2800, efficiency: 78 },
                      { name: 'Bandra Community Center', voted: 890, total: 2500, efficiency: 72 },
                      { name: 'Government High School', voted: 567, total: 1800, efficiency: 68 }
                    ].map((station) => (
                      <div key={station.name} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{station.name}</span>
                          <span className="text-gray-600">{station.voted}/{station.total}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Progress value={(station.voted / station.total) * 100} className="flex-1" />
                          <Badge variant={station.efficiency > 90 ? 'default' : station.efficiency > 70 ? 'secondary' : 'outline'}>
                            {station.efficiency}%
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Voting Trends */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Voting Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="text-xl font-bold text-blue-600">67.8%</div>
                        <p className="text-xs text-blue-800">Peak Hour Turnout</p>
                        <p className="text-xs text-gray-500">11 AM - 12 PM</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="text-xl font-bold text-green-600">1,247</div>
                        <p className="text-xs text-green-800">Avg Votes/Hour</p>
                        <p className="text-xs text-gray-500">Last 3 hours</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <div className="text-xl font-bold text-purple-600">2.3 min</div>
                        <p className="text-xs text-purple-800">Avg Vote Time</p>
                        <p className="text-xs text-gray-500">Per voter</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Hourly Voting Pattern</h4>
                      <div className="space-y-2">
                        {[
                          { hour: '07:00-08:00', votes: 156, percentage: 12 },
                          { hour: '08:00-09:00', votes: 234, percentage: 18 },
                          { hour: '09:00-10:00', votes: 412, percentage: 32 },
                          { hour: '10:00-11:00', votes: 567, percentage: 44 },
                          { hour: '11:00-12:00', votes: 678, percentage: 52 },
                          { hour: '12:00-13:00', votes: 543, percentage: 42 },
                          { hour: '13:00-14:00', votes: 456, percentage: 35 }
                        ].map((period, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <span className="text-sm w-24">{period.hour}</span>
                            <Progress value={period.percentage} className="flex-1" />
                            <span className="text-sm w-16 text-right">{period.votes}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Geographic Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3">Ward-wise Turnout</h4>
                      <div className="space-y-3">
                        {[
                          { ward: 'Ward 15 (Bandra)', turnout: 78.5, voters: 12450 },
                          { ward: 'Ward 8 (Deccan)', turnout: 82.1, voters: 8900 },
                          { ward: 'Ward 12 (Andheri)', turnout: 69.3, voters: 15600 },
                          { ward: 'Ward 22 (Juhu)', turnout: 74.8, voters: 11200 },
                          { ward: 'Ward 7 (Vile Parle)', turnout: 71.2, voters: 9800 }
                        ].map((ward, index) => (
                          <div key={index} className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <span className="font-medium text-sm">{ward.ward}</span>
                              <Badge variant={ward.turnout > 75 ? 'default' : 'secondary'}>
                                {ward.turnout}%
                              </Badge>
                            </div>
                            <Progress value={ward.turnout} className="mb-1" />
                            <p className="text-xs text-gray-600">{ward.voters.toLocaleString()} registered voters</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* System Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="h-5 w-5 mr-2" />
                  System Performance & Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold">Blockchain Network</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Block Height:</span>
                        <span className="font-mono">#887,542</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Hash Rate:</span>
                        <span className="text-green-600">1.2 TH/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Network Nodes:</span>
                        <span>127 active</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg Block Time:</span>
                        <span>15.3s</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Security Metrics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Failed Auth Attempts:</span>
                        <span className="text-red-600">23</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Encryption Status:</span>
                        <span className="text-green-600">AES-256</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Certificate Validity:</span>
                        <span className="text-green-600">Valid</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Last Security Scan:</span>
                        <span>14:20</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">System Health</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Server Uptime:</span>
                        <span className="text-green-600">99.98%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Memory Usage:</span>
                        <span>67%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Network Latency:</span>
                        <span className="text-green-600">12ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Storage:</span>
                        <span>2.4TB/5TB</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="audit">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Link className="h-5 w-5 mr-2" />
                  Blockchain Audit Trail
                </CardTitle>
                <CardDescription>Immutable record of all voting transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {auditTrail.map((transaction, index) => (
                    <div key={index} className="p-3 border rounded-lg bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Link className="h-4 w-4 mr-2 text-blue-600" />
                          <span className="font-mono text-sm">{transaction.hash}</span>
                        </div>
                        <Badge variant="outline">{transaction.action}</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {transaction.timestamp} - {transaction.center}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Election Results
                </CardTitle>
                <CardDescription>
                  {electionStatus === 'completed' ? 'Final Results' : 'Results will be available after election completion'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {electionStatus === 'completed' ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 border rounded-lg text-center">
                        <div className="text-2xl font-bold text-blue-600">45,670</div>
                        <p className="text-gray-600">Total Votes</p>
                      </div>
                      <div className="p-4 border rounded-lg text-center">
                        <div className="text-2xl font-bold text-green-600">98.5%</div>
                        <p className="text-gray-600">Valid Votes</p>
                      </div>
                      <div className="p-4 border rounded-lg text-center">
                        <div className="text-2xl font-bold">30.4%</div>
                        <p className="text-gray-600">Final Turnout</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-semibold">Candidate Results</h4>
                      {candidateResultsArray.map((candidate) => (
                        <div key={candidate.id} className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <div>
                              <span className="font-medium">{candidate.name}</span>
                              <span className="text-gray-600 ml-2">({candidate.party})</span>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold">{candidate.votes.toLocaleString()}</div>
                              <div className="text-sm text-gray-600">{candidate.percentage}%</div>
                            </div>
                          </div>
                          <Progress value={candidate.percentage} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <BarChart3 className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <p>Results will be automatically calculated and displayed when the election is completed.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Candidate Management Dialog */}
      <Dialog open={showCandidateDialog} onOpenChange={setShowCandidateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Candidate</DialogTitle>
            <DialogDescription>
              Register a new candidate for the election
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="candidateName">Candidate Name</Label>
              <Input
                id="candidateName"
                placeholder="Full name of the candidate"
                value={newCandidate.name}
                onChange={(e) => setNewCandidate(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="party">Political Party</Label>
              <Input
                id="party"
                placeholder="Party name or Independent"
                value={newCandidate.party}
                onChange={(e) => setNewCandidate(prev => ({ ...prev, party: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="symbol">Election Symbol</Label>
              <Select value={newCandidate.symbol} onValueChange={(value) => setNewCandidate(prev => ({ ...prev, symbol: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a symbol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="🦅">🦅 Eagle</SelectItem>
                  <SelectItem value="🌳">🌳 Tree</SelectItem>
                  <SelectItem value="🏺">🏺 Pot</SelectItem>
                  <SelectItem value="⚽">⚽ Football</SelectItem>
                  <SelectItem value="🌻">🌻 Sunflower</SelectItem>
                  <SelectItem value="🔨">🔨 Hammer</SelectItem>
                  <SelectItem value="📚">📚 Book</SelectItem>
                  <SelectItem value="🚲">🚲 Bicycle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={() => setShowCandidateDialog(false)} className="flex-1">
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  const id = `C${(candidates.length + 1).toString().padStart(3, '0')}`;
                  setCandidates(prev => [...prev, { ...newCandidate, id }]);
                  setNewCandidate({ name: '', party: '', symbol: '', profileImage: '' });
                  setShowCandidateDialog(false);
                }} 
                disabled={!newCandidate.name || !newCandidate.party || !newCandidate.symbol}
                className="flex-1"
              >
                Add Candidate
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}