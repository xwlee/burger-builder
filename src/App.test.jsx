import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { BrowserRouter, MemoryRouter, Route } from 'react-router-dom';
import { expect, it } from 'vitest';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import { AuthContext } from './contexts/AuthContext';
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
        retryAnonymousSignIn: () => Promise.resolve()
      }}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AuthContext.Provider>,
      div
    );
  });
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});

const PrivateOrders = () => <p>Private orders</p>;

const renderProtectedRoute = (user, configError = null) => {
  const div = document.createElement('div');
  act(() => {
    ReactDOM.render(
      <AuthContext.Provider value={{
        user,
        authReady: true,
        configError,
        authError: null,
        retryAnonymousSignIn: () => Promise.resolve()
      }}>
        <MemoryRouter initialEntries={['/orders']}>
          <ProtectedRoute path="/orders" component={PrivateOrders} />
          <Route exact path="/"><p>Burger builder</p></Route>
        </MemoryRouter>
      </AuthContext.Provider>,
      div
    );
  });
  return div;
};

it('redirects users without a Firebase session to the burger builder', () => {
  const div = renderProtectedRoute(null);
  expect(div.textContent).toContain('Burger builder');
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});

it('renders protected routes for signed-in users', () => {
  const div = renderProtectedRoute({ uid: 'user-123' });
  expect(div.textContent).toContain('Private orders');
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});

it('shows a Firebase setup error instead of loading a protected page', () => {
  const div = renderProtectedRoute(null, 'Set Firebase config values.');
  expect(div.textContent).toContain('Firebase is unavailable');
  expect(div.textContent).toContain('Set Firebase config values.');
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});
