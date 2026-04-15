import React from 'react';
import UserProfile from '../src/components/userprofile/userprofile';

const Dashboard = () => {
  return (
    <div className="dashboard" >
      <h2 style={{ color: '#ffe063' }}>User Dashboard</h2>
      
      <div style={{width: '100%', backgroundColor: 'aliceblue', display: 'flex', gap: '1em', justifyContent: 'center', alignItems: 'center'}}>
      <UserProfile name="Amit Sharma" age={28} isAdmin={true} />
      <UserProfile name="Priya Patel" age={24} isAdmin={false} />
      <UserProfile name="Rahul Verma" age={31} isAdmin={false} />
      </div>
    </div>
  );
};

export default Dashboard;
