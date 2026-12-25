import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { BrowserRouter, MemoryRouter, Route } from 'react-router-dom';
import { expect, it } from 'vitest';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import { AuthContext } from './contexts/AuthContext';
import Auth from './containers/Auth/Auth';
import App from './App';

it('renders without crashing', () => {
  const div = document.createElement('div');
  act(() => {
    ReactDOM.render(
      <AuthContext.Provider value={{
        user: null,
        authReady: true,
        configError: null,
        authError: null,
        signUp: () => Promise.resolve(),
        signIn: () => Promise.resolve(),
        signOut: () => Promise.resolve()
      }}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AuthContext.Provider>,
      div
    );
  });
  act(() => ReactDOM.unmountComponentAtNode(div));
});

const PrivateOrders = () => <p>Private orders</p>;

const renderProtectedRoute = user => {
  const div = document.createElement('div');
  act(() => {
    ReactDOM.render(
      <AuthContext.Provider value={{ user, authReady: true }}>
        <MemoryRouter initialEntries={['/orders']}>
          <ProtectedRoute path="/orders" component={PrivateOrders} />
          <Route path="/auth"><p>Sign in</p></Route>
        </MemoryRouter>
      </AuthContext.Provider>,
      div
    );
  });
  return div;
};

it('redirects signed-out users from protected routes to sign in', () => {
  const div = renderProtectedRoute(null);
  expect(div.textContent).toContain('Sign in');
  act(() => ReactDOM.unmountComponentAtNode(div));
});

it('renders protected routes for signed-in users', () => {
  const div = renderProtectedRoute({ uid: 'user-123' });
  expect(div.textContent).toContain('Private orders');
  act(() => ReactDOM.unmountComponentAtNode(div));
});

it('explains missing Firebase configuration and disables sign-in', () => {
  const div = document.createElement('div');
  act(() => {
    ReactDOM.render(
      <AuthContext.Provider value={{
        user: null,
        authReady: true,
        configError: 'Firebase is not configured.',
        authError: null,
        signIn: () => Promise.resolve(),
        signUp: () => Promise.resolve()
      }}>
        <MemoryRouter initialEntries={['/auth']}>
          <Auth />
        </MemoryRouter>
      </AuthContext.Provider>,
      div
    );
  });

  expect(div.textContent).toContain('Firebase is not configured.');
  expect(div.querySelector('form button').disabled).toBe(true);
  act(() => ReactDOM.unmountComponentAtNode(div));
});
