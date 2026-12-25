import React from 'react';
import { Route, Switch } from 'react-router-dom';

import Layout from './hoc/Layout/Layout';
import BurgerBuilder from './containers/BurgerBuilder/BurgerBuilder';
import Checkout from './containers/Checkout/Checkout';
import Orders from './containers/Orders/Orders';
import Auth from './containers/Auth/Auth';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

const App = () => (
  <Layout>
    <Switch>
      <Route path="/auth" component={Auth} />
      <ProtectedRoute path="/checkout" component={Checkout} />
      <ProtectedRoute path="/orders" component={Orders} />
      <Route path="/" exact component={BurgerBuilder} />
    </Switch>
  </Layout>
);

export default App;
