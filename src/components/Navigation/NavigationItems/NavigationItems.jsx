import React, { useContext, useState } from 'react';
import { useHistory } from 'react-router-dom';

import classes from './NavigationItems.module.css';
import NavigationItem from './NavigationItem/NavigationItem';
import { AuthContext } from '../../../contexts/AuthContext';

const NavigationItems = () => {
  const { user, authReady, signOut } = useContext(AuthContext);
  const [error, setError] = useState('');
  const history = useHistory();

  const signOutHandler = async () => {
    try {
      await signOut();
      history.replace('/');
    } catch (signOutError) {
      setError(signOutError.message);
    }
  };

  return (
    <ul className={classes.NavigationItems}>
      <NavigationItem link="/" exact>Burger Builder</NavigationItem>
      {authReady && user && <NavigationItem link="/orders">Orders</NavigationItem>}
      {authReady && !user && <NavigationItem link="/auth">Sign in</NavigationItem>}
      {authReady && user && (
        <li className={classes.NavigationAction}>
          <button type="button" onClick={signOutHandler}>Sign out</button>
        </li>
      )}
      {error && <li role="alert">{error}</li>}
    </ul>
  );
};

export default NavigationItems;