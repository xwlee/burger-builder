import React from 'react';

import { AuthContext } from '../../contexts/AuthContext';
import classes from './AuthStatus.module.css';

const AuthStatus = () => (
  <AuthContext.Consumer>
    {({ configError, authError, retryAnonymousSignIn }) => {
      const error = configError || authError;
      if (!error) {
        return null;
      }

      return (
        <div className={classes.Status} role="alert">
          <span>Firebase is unavailable: {error}</span>
          {!configError && (
            <button type="button" onClick={retryAnonymousSignIn}>
              Retry connection
            </button>
          )}
        </div>
      );
    }}
  </AuthContext.Consumer>
);

export default AuthStatus;
