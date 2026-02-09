import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserById } from '../store/usersThunks';
import { RootState } from '../store';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { selectedUser, loading, error } = useSelector(
    (state: RootState) => state.users
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchUserById(parseInt(id)) as any);
    }
  }, [dispatch, id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!selectedUser) return <div>User not found</div>;

  return (
    <div className="user-detail-container">
      <Link to="/users" className="back-link">
        ← Back to Users
      </Link>
      <div className="user-detail-card">
        <h2>{selectedUser.name}</h2>
        <div className="user-info">
          <p><strong>Username:</strong> {selectedUser.username}</p>
          <p><strong>Email:</strong> {selectedUser.email}</p>
          <p><strong>Phone:</strong> {selectedUser.phone}</p>
          <p><strong>Website:</strong> 
            <a href={`https://${selectedUser.website}`} target="_blank" rel="noreferrer">
              {selectedUser.website}
            </a>
          </p>
        </div>
        
        <div className="address-section">
          <h3>Address</h3>
          <p>{selectedUser.address.street}, {selectedUser.address.suite}</p>
          <p>{selectedUser.address.city}, {selectedUser.address.zipcode}</p>
        </div>
        
        <div className="company-section">
          <h3>Company</h3>
          <p><strong>{selectedUser.company.name}</strong></p>
          <p>{selectedUser.company.catchPhrase}</p>
          <p>{selectedUser.company.bs}</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;