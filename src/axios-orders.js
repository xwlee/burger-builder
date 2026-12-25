import axios from 'axios';
import { auth, databaseURL } from './firebase';

const instance = axios.create({
  baseURL: `${databaseURL.replace(/\/$/, '')}/`
});

instance.interceptors.request.use(async config => {
  if (auth && auth.currentUser) {
    config.params = {
      ...config.params,
      auth: await auth.currentUser.getIdToken()
    };
  }
  return config;
});

export default instance;