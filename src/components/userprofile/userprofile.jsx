import React from 'react';
import './userprofile.css';

const UserProfile = ({ name, age, isAdmin }) => {
  return (
    <div className={`user-card ${isAdmin ? 'admin-border' : ''}`}>
      <h3>{name}</h3>
      <p>Age: {age}</p>
      {isAdmin && <span className="admin-badge">Admin Access</span>}
    </div>
  );
};

export default UserProfile;
