import React, { Component, createContext } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut
} from 'firebase/auth';

import { auth, firebaseConfigError } from '../firebase';

export const AuthContext = createContext({
  user: null,
  authReady: false,
  configError: firebaseConfigError,
  authError: null,
  signUp: () => Promise.reject(new Error(firebaseConfigError)),
  signIn: () => Promise.reject(new Error(firebaseConfigError)),
  signOut: () => Promise.reject(new Error(firebaseConfigError))
});

export class AuthProvider extends Component {
  state = {
    user: null,
    authReady: false,
    authError: null
  };

  componentDidMount() {
    if (!auth) {
      this.setState({ authReady: true });
      return;
    }

    this.unsubscribe = onAuthStateChanged(
      auth,
      user => this.setState({ user, authReady: true, authError: null }),
      error => this.setState({ authReady: true, authError: error.message })
    );
  }

  componentWillUnmount() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  requireAuth = () => {
    if (!auth) {
      throw new Error(firebaseConfigError);
    }
    return auth;
  };

  signUp = (email, password) =>
    createUserWithEmailAndPassword(this.requireAuth(), email, password);

  signIn = (email, password) =>
    signInWithEmailAndPassword(this.requireAuth(), email, password);

  signOut = () => firebaseSignOut(this.requireAuth());

  render() {
    return (
      <AuthContext.Provider
        value={{
          ...this.state,
          configError: firebaseConfigError,
          signUp: this.signUp,
          signIn: this.signIn,
          signOut: this.signOut
        }}>
        {this.props.children}
      </AuthContext.Provider>
    );
  }
}
