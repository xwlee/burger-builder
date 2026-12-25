import React, { Component, createContext } from 'react';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';

import { auth, firebaseConfigError } from '../firebase';

export const AuthContext = createContext({
  user: null,
  authReady: false,
  configError: firebaseConfigError,
  authError: null,
  retryAnonymousSignIn: () => Promise.resolve()
});

export class AuthProvider extends Component {
  state = {
    user: null,
    authReady: false,
    authError: null
  };

  signInPending = false;
  mounted = false;

  componentDidMount() {
    this.mounted = true;
    if (!auth) {
      this.setState({ authReady: true });
      return;
    }

    this.unsubscribe = onAuthStateChanged(
      auth,
      user => {
        if (user) {
          this.signInPending = false;
          if (this.mounted) {
            this.setState({ user, authReady: true, authError: null });
          }
        } else if (!this.signInPending) {
          this.retryAnonymousSignIn();
        }
      },
      error => {
        this.signInPending = false;
        if (this.mounted) {
          this.setState({ authReady: true, authError: error.message });
        }
      }
    );
  }

  componentWillUnmount() {
    this.mounted = false;
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  retryAnonymousSignIn = () => {
    if (!auth) {
      if (this.mounted) {
        this.setState({ authReady: true });
      }
      return Promise.resolve();
    }

    if (this.signInPending) {
      return this.signInPromise;
    }

    this.signInPending = true;
    if (this.mounted) {
      this.setState({ authReady: false, authError: null });
    }
    this.signInPromise = signInAnonymously(auth)
      .then(({ user }) => {
        this.signInPending = false;
        if (this.mounted) {
          this.setState({ user, authReady: true, authError: null });
        }
      })
      .catch(error => {
        this.signInPending = false;
        if (this.mounted) {
          this.setState({ authReady: true, authError: error.message });
        }
      });

    return this.signInPromise;
  };

  render() {
    return (
      <AuthContext.Provider
        value={{
          ...this.state,
          configError: firebaseConfigError,
          retryAnonymousSignIn: this.retryAnonymousSignIn
        }}>
        {this.props.children}
      </AuthContext.Provider>
    );
  }
}
