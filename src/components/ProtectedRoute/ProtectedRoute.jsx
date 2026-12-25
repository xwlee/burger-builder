import React from 'react';
import { Redirect, Route } from 'react-router-dom';

import Spinner from '../UI/Spinner/Spinner';
import { AuthContext } from '../../contexts/AuthContext';

const ProtectedRoute = ({ component: Component, ...routeProps }) => (
  <AuthContext.Consumer>
    {({ user, authReady, configError, authError, retryAnonymousSignIn }) => (
      <Route
        {...routeProps}
        render={props => {
          if (!authReady) {
            return <Spinner />;
          }
          if (!user && (configError || authError)) {
            return (
              <div role="alert">
                <p>Firebase is unavailable: {configError || authError}</p>
                {!configError && (
                  <button type="button" onClick={retryAnonymousSignIn}>
                    Retry connection
                  </button>
                )}
              </div>
            );
          }
          if (!user) {
            return <Redirect to="/" />;
          }
          return <Component {...props} user={user} />;
        }}
      />
    )}
  </AuthContext.Consumer>
);

export default ProtectedRoute;
