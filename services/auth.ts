import axios from 'axios';
import { User } from '@/types';

const API_URL = 'https://dummyjson.com/auth';

export const login = async (username: string, password: string) => {
  const response = await axios.post(`${ API_URL }/login`, {
    username,
    password,
    expiresInMins: 60, // optional
  });
  return response.data;
};

export const getCurrentUser = async (token: string) => {
  const response = await axios.get<User>(`${ API_URL }/me`, {
    headers: {
      Authorization: `Bearer ${ token }`,
    },
  });
  return response.data;
};

export const refreshToken = async (refreshToken: string) => {
  const response = await axios.post(`${ API_URL }/refresh`, {
    refreshToken,
    expiresInMins: 60,
  });
  return response.data;
};
