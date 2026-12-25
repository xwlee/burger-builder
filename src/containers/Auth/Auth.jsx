import React, { useContext, useState } from 'react';
import { Redirect, useLocation } from 'react-router-dom';

import Button from '../../components/UI/Button/Button';
import Spinner from '../../components/UI/Spinner/Spinner';
import { AuthContext } from '../../contexts/AuthContext';
import classes from './Auth.module.css';

const Auth = () => {
  const { user, authReady, configError, authError, signIn, signUp } = useContext(AuthContext);
  const location = useLocation();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!authReady) {
    return <Spinner />;
  }

  if (user) {
    return <Redirect to={location.state?.from || '/'} />;
  }

  const submitHandler = async event => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        await signUp(email, password);
      } else {
        await signIn(email, password);
      }
    } catch (authFailure) {
      setError(authFailure.message);
      setLoading(false);
    }
  };

  const form = (
    <form onSubmit={submitHandler}>
      <label className={classes.Label} htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={event => setEmail(event.target.value)}
        required
      />
      <label className={classes.Label} htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete={isSignUp ? 'new-password' : 'current-password'}
        minLength="6"
        value={password}
        onChange={event => setPassword(event.target.value)}
        required
      />
      <Button btnType="Success" disabled={loading || !!configError}>
        {loading ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}
      </Button>
    </form>
  );

  return (
    <div className={classes.Auth}>
      <h1>{isSignUp ? 'Create an account' : 'Sign in'}</h1>
      {configError && <p className={classes.Error} role="alert">{configError}</p>}
      {(error || authError) && (
        <p className={classes.Error} role="alert">{error || authError}</p>
      )}
      {form}
      <button
        className={classes.ModeToggle}
        type="button"
        onClick={() => {
          setIsSignUp(!isSignUp);
          setError('');
        }}>
        {isSignUp ? 'Already have an account? Sign in' : 'Need an account? Sign up'}
      </button>
    </div>
  );
};

export default Auth;
