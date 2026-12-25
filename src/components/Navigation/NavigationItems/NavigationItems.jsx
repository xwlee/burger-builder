import React, { useContext } from 'react';

import classes from './NavigationItems.module.css';
import NavigationItem from './NavigationItem/NavigationItem';
import { AuthContext } from '../../../contexts/AuthContext';

const NavigationItems = () => {
  const { user, authReady } = useContext(AuthContext);

  return (
    <ul className={classes.NavigationItems}>
      <NavigationItem link="/" exact>Burger Builder</NavigationItem>
      {authReady && user && <NavigationItem link="/orders">Orders</NavigationItem>}
    </ul>
  );
};

export default NavigationItems;