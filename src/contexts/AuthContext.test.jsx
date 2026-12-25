import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { expect, it, vi } from 'vitest';

const { onAuthStateChanged, signInAnonymously } = vi.hoisted(() => ({
  onAuthStateChanged: vi.fn(),
  signInAnonymously: vi.fn()
}));

vi.mock('firebase/auth', () => ({
  onAuthStateChanged,
  signInAnonymously
}));

vi.mock('../firebase', () => ({
  auth: { currentUser: null },
  firebaseConfigError: null
}));

import { AuthContext, AuthProvider } from './AuthContext';

it('starts an anonymous Firebase session without user credentials', async () => {
  const user = { uid: 'anonymous-user' };
  onAuthStateChanged.mockImplementation((_auth, callback) => {
    callback(null);
    return () => {};
  });
  signInAnonymously.mockResolvedValue({ user });

  const div = document.createElement('div');
  await act(async () => {
    ReactDOM.render(
      <AuthProvider>
        <AuthContext.Consumer>
          {({ user: currentUser, authReady }) => (
            <p>{authReady && currentUser ? currentUser.uid : 'Connecting'}</p>
          )}
        </AuthContext.Consumer>
      </AuthProvider>,
      div
    );
  });

  expect(signInAnonymously).toHaveBeenCalledOnce();
  expect(div.textContent).toBe('anonymous-user');
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});
