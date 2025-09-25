import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Election management routes
app.get('/make-server-d44edd83/election/status', async (c) => {
  try {
    const status = await kv.get('election_status') || 'not-started';
    return c.json({ status });
  } catch (error) {
    console.log('Error getting election status:', error);
    return c.json({ error: 'Failed to get election status' }, 500);
  }
});

app.post('/make-server-d44edd83/election/start', async (c) => {
  try {
    await kv.set('election_status', 'active');
    await kv.set('election_started_at', new Date().toISOString());
    
    // Initialize vote counters
    await kv.set('total_votes_cast', 0);
    await kv.set('candidate_votes', {
      'C001': 0,
      'C002': 0,
      'C003': 0,
      'C004': 0
    });
    
    // Initialize polling stations data
    await kv.set('polling_stations_data', {});
    
    return c.json({ success: true, message: 'Election started' });
  } catch (error) {
    console.log('Error starting election:', error);
    return c.json({ error: 'Failed to start election' }, 500);
  }
});

app.post('/make-server-d44edd83/election/stop', async (c) => {
  try {
    await kv.set('election_status', 'counting');
    await kv.set('election_ended_at', new Date().toISOString());
    
    return c.json({ success: true, message: 'Election moved to counting phase' });
  } catch (error) {
    console.log('Error stopping election:', error);
    return c.json({ error: 'Failed to stop election' }, 500);
  }
});

app.post('/make-server-d44edd83/election/finalize', async (c) => {
  try {
    await kv.set('election_status', 'completed');
    await kv.set('election_finalized_at', new Date().toISOString());
    
    return c.json({ success: true, message: 'Election completed and results finalized' });
  } catch (error) {
    console.log('Error finalizing election:', error);
    return c.json({ error: 'Failed to finalize election' }, 500);
  }
});

// Voter authentication and management
app.post('/make-server-d44edd83/voter/verify', async (c) => {
  try {
    const { aadhaar, voterId } = await c.req.json();
    
    // Demo verification - in real system this would check against voter database
    if (aadhaar === '1234-5678-9012' && voterId === 'ABC1234567') {
      return c.json({ 
        verified: true, 
        voter: {
          id: 'VOT001',
          name: 'Rahul Sharma',
          aadhaar,
          voterId,
          constituency: 'Mumbai North - 161',
          pollingStation: 'Bandra Community Center'
        }
      });
    }
    
    return c.json({ verified: false, message: 'Invalid credentials' }, 400);
  } catch (error) {
    console.log('Error verifying voter:', error);
    return c.json({ error: 'Verification failed' }, 500);
  }
});

app.get('/make-server-d44edd83/voter/:voterId/status', async (c) => {
  try {
    const voterId = c.req.param('voterId');
    const hasVoted = await kv.get(`voter_voted_${voterId}`) || false;
    const voteHash = await kv.get(`voter_hash_${voterId}`) || null;
    
    return c.json({ hasVoted, voteHash });
  } catch (error) {
    console.log('Error checking voter status:', error);
    return c.json({ error: 'Failed to check voter status' }, 500);
  }
});

// Voting operations
app.post('/make-server-d44edd83/vote/cast', async (c) => {
  try {
    const { voterId, candidateId, stationId, timestamp } = await c.req.json();
    
    // Check if voter has already voted
    const hasVoted = await kv.get(`voter_voted_${voterId}`);
    if (hasVoted) {
      return c.json({ error: 'Voter has already cast their vote' }, 400);
    }
    
    // Check election status
    const electionStatus = await kv.get('election_status');
    if (electionStatus !== 'active') {
      return c.json({ error: 'Election is not currently active' }, 400);
    }
    
    // Generate blockchain transaction hash (simulation)
    const transactionHash = `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 8)}`;
    
    // Record the vote
    await kv.set(`voter_voted_${voterId}`, true);
    await kv.set(`voter_hash_${voterId}`, transactionHash);
    
    // Update vote counts
    const candidateVotes = await kv.get('candidate_votes') || {};
    candidateVotes[candidateId] = (candidateVotes[candidateId] || 0) + 1;
    await kv.set('candidate_votes', candidateVotes);
    
    const totalVotes = await kv.get('total_votes_cast') || 0;
    await kv.set('total_votes_cast', totalVotes + 1);
    
    // Update station-specific vote count
    if (stationId) {
      const stationVotes = await kv.get(`station_votes_${stationId}`) || 0;
      await kv.set(`station_votes_${stationId}`, stationVotes + 1);
    }
    
    // Store blockchain transaction (audit trail)
    const blockchainTx = {
      hash: transactionHash,
      voterId, // In real system, this would be anonymized
      candidateId,
      stationId: stationId || 'Unknown',
      timestamp,
      blockNumber: Math.floor(Math.random() * 1000000) + 887000,
      verified: true
    };
    
    await kv.set(`blockchain_tx_${transactionHash}`, blockchainTx);
    
    // Add to audit trail
    const auditTrail = await kv.get('audit_trail') || [];
    auditTrail.push({
      hash: transactionHash,
      action: 'Vote Cast',
      timestamp,
      center: stationId === 'PS001' ? 'Bandra Community Center' : 
             stationId === 'PS002' ? 'St. Andrews School' : 
             stationId === 'PS003' ? 'Fergusson College' : 'Unknown Station'
    });
    await kv.set('audit_trail', auditTrail.slice(-50)); // Keep last 50 transactions
    
    return c.json({ 
      success: true, 
      transactionHash,
      blockNumber: blockchainTx.blockNumber,
      message: 'Vote successfully recorded on blockchain'
    });
  } catch (error) {
    console.log('Error casting vote:', error);
    return c.json({ error: 'Failed to cast vote' }, 500);
  }
});

// Results and monitoring
app.get('/make-server-d44edd83/results/live', async (c) => {
  try {
    const candidateVotes = await kv.get('candidate_votes') || {};
    const totalVotes = await kv.get('total_votes_cast') || 0;
    const electionStatus = await kv.get('election_status') || 'not-started';
    
    return c.json({
      electionStatus,
      totalVotes,
      candidateVotes,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    console.log('Error getting live results:', error);
    return c.json({ error: 'Failed to get results' }, 500);
  }
});

app.get('/make-server-d44edd83/monitoring/stats', async (c) => {
  try {
    const totalVotes = await kv.get('total_votes_cast') || 0;
    const auditTrail = await kv.get('audit_trail') || [];
    
    return c.json({
      totalVoters: 150000,
      votedCount: totalVotes,
      activePollingStations: 45,
      completedStations: 8,
      recentActivity: auditTrail.slice(-10)
    });
  } catch (error) {
    console.log('Error getting monitoring stats:', error);
    return c.json({ error: 'Failed to get stats' }, 500);
  }
});

app.get('/make-server-d44edd83/audit/trail', async (c) => {
  try {
    const auditTrail = await kv.get('audit_trail') || [];
    
    return c.json({
      transactions: auditTrail.reverse() // Show most recent first
    });
  } catch (error) {
    console.log('Error getting audit trail:', error);
    return c.json({ error: 'Failed to get audit trail' }, 500);
  }
});

// Blockchain verification
app.get('/make-server-d44edd83/blockchain/verify/:hash', async (c) => {
  try {
    const hash = c.req.param('hash');
    const transaction = await kv.get(`blockchain_tx_${hash}`);
    
    if (!transaction) {
      return c.json({ verified: false, message: 'Transaction not found' }, 404);
    }
    
    return c.json({
      verified: true,
      transaction: {
        hash: transaction.hash,
        blockNumber: transaction.blockNumber,
        timestamp: transaction.timestamp,
        verified: transaction.verified
      }
    });
  } catch (error) {
    console.log('Error verifying blockchain transaction:', error);
    return c.json({ error: 'Verification failed' }, 500);
  }
});

// Admin authentication
app.post('/make-server-d44edd83/admin/login', async (c) => {
  try {
    const { adminId, password } = await c.req.json();
    
    // Demo authentication
    if (adminId === 'CEC001' && password === 'admin123') {
      return c.json({ 
        success: true, 
        admin: {
          id: 'CEC001',
          name: 'Chief Election Commissioner',
          role: 'admin'
        }
      });
    }
    
    return c.json({ success: false, message: 'Invalid credentials' }, 401);
  } catch (error) {
    console.log('Error during admin login:', error);
    return c.json({ error: 'Login failed' }, 500);
  }
});

// Polling admin authentication
app.post('/make-server-d44edd83/polling-admin/login', async (c) => {
  try {
    const { stationId, password } = await c.req.json();
    
    // Demo authentication for polling stations
    const pollingStations = {
      'PS001': { name: 'Bandra Community Center', password: 'station123', adminName: 'Rajesh Gupta' },
      'PS002': { name: 'St. Andrews School', password: 'station456', adminName: 'Priya Singh' },
      'PS003': { name: 'Fergusson College', password: 'station789', adminName: 'Amit Kumar' }
    };
    
    const station = pollingStations[stationId as keyof typeof pollingStations];
    
    if (station && station.password === password) {
      return c.json({ 
        success: true, 
        admin: {
          id: `PA_${stationId}`,
          name: station.adminName,
          role: 'polling-admin',
          stationId,
          stationName: station.name
        }
      });
    }
    
    return c.json({ success: false, message: 'Invalid station ID or password' }, 401);
  } catch (error) {
    console.log('Error during polling admin login:', error);
    return c.json({ error: 'Login failed' }, 500);
  }
});

// Polling station statistics
app.get('/make-server-d44edd83/polling-station/:stationId/stats', async (c) => {
  try {
    const stationId = c.req.param('stationId');
    
    // Get station-specific vote count
    const stationVotes = await kv.get(`station_votes_${stationId}`) || 0;
    
    // Demo data for station stats
    const stationData = {
      'PS001': { totalVoters: 2500, queueCount: 12 },
      'PS002': { totalVoters: 3200, queueCount: 8 },
      'PS003': { totalVoters: 4100, queueCount: 15 }
    };
    
    const station = stationData[stationId as keyof typeof stationData] || { totalVoters: 2500, queueCount: 0 };
    
    return c.json({
      totalVoters: station.totalVoters,
      votedCount: stationVotes,
      queueCount: station.queueCount
    });
  } catch (error) {
    console.log('Error getting station stats:', error);
    return c.json({ error: 'Failed to get station stats' }, 500);
  }
});

// Submit polling station data
app.post('/make-server-d44edd83/polling-station/:stationId/submit', async (c) => {
  try {
    const stationId = c.req.param('stationId');
    const { submissionCode, totalVotes, timestamp } = await c.req.json();
    
    // Verify submission code (demo)
    if (submissionCode !== 'SUBMIT2024') {
      return c.json({ error: 'Invalid submission code' }, 400);
    }
    
    // Check election status - only allow during counting or completed phase
    const electionStatus = await kv.get('election_status');
    if (electionStatus !== 'counting' && electionStatus !== 'completed') {
      return c.json({ error: 'Data submission not allowed during this phase' }, 400);
    }
    
    // Store station submission data
    const submissionData = {
      stationId,
      totalVotes,
      timestamp,
      submitted: true,
      submittedAt: new Date().toISOString()
    };
    
    await kv.set(`station_submission_${stationId}`, submissionData);
    
    // Update polling stations data registry
    const pollingStationsData = await kv.get('polling_stations_data') || {};
    pollingStationsData[stationId] = submissionData;
    await kv.set('polling_stations_data', pollingStationsData);
    
    return c.json({ 
      success: true, 
      message: 'Station data submitted successfully to Election Commission' 
    });
  } catch (error) {
    console.log('Error submitting station data:', error);
    return c.json({ error: 'Failed to submit station data' }, 500);
  }
});

// Health check
app.get('/make-server-d44edd83/health', (c) => {
  return c.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);