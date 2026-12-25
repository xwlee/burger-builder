import axios from 'axios';
import { auth, databaseURL, firebaseConfigError } from './firebase';

const instance = axios.create({
  baseURL: databaseURL ? `${databaseURL.replace(/\/$/, '')}/` : undefined
});

instance.interceptors.request.use(async config => {
  if (!databaseURL) {
    throw new Error(firebaseConfigError || 'Firebase Realtime Database URL is not configured.');
  }

  if (auth && auth.currentUser) {
    config.params = {
      ...config.params,
      auth: await auth.currentUser.getIdToken()
    };
  }
  return config;
});

export default instance;