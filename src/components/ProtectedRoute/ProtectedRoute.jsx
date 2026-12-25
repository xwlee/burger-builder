import React from 'react';
import { Redirect, Route } from 'react-router-dom';

import Spinner from '../UI/Spinner/Spinner';
import { AuthContext } from '../../contexts/AuthContext';

const ProtectedRoute = ({ component: Component, ...routeProps }) => (
  <AuthContext.Consumer>
    {({ user, authReady }) => (
      <Route
        {...routeProps}
        render={props => {
          if (!authReady) {
            return <Spinner />;
          }
          if (!user) {
            return (
              <Redirect
                to={{
                  pathname: '/auth',
                  state: { from: props.location }
                }}
              />
            );
          }
          return <Component {...props} user={user} />;
        }}
      />
    )}
  </AuthContext.Consumer>
);

export default ProtectedRoute;
