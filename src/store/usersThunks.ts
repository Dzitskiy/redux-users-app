import { AppDispatch } from './index';
import { userAPI } from '../services/api';
import {
  setUsers,
  setSelectedUser,
  setLoading,
  setError,
  clearError,
} from './usersSlice';

export const fetchUsers = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(clearError());
    dispatch(setLoading(true));
    
    const response = await userAPI.getUsers();
    dispatch(setUsers(response.data));
  } catch (err: any) {
    dispatch(setError(err.message || 'Failed to fetch users'));
  }
};

export const fetchUserById = (id: number) => async (dispatch: AppDispatch) => {
  try {
    dispatch(clearError());
    dispatch(setLoading(true));
    
    const response = await userAPI.getUserById(id);
    dispatch(setSelectedUser(response.data));
  } catch (err: any) {
    dispatch(setError(err.message || `Failed to fetch user ${id}`));
  }
};