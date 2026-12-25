import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { MemoryRouter, Route } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';

const { get, post, interceptorUse, interceptorEject } = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  interceptorUse: vi.fn(() => 1),
  interceptorEject: vi.fn()
}));

vi.mock('../../../axios-orders', () => ({
  default: {
    get,
    post,
    interceptors: {
      request: { use: interceptorUse, eject: interceptorEject },
      response: { use: interceptorUse, eject: interceptorEject }
    }
  }
}));

import ContactData from './ContactData';
import Orders from '../../Orders/Orders';

beforeEach(() => {
  vi.clearAllMocks();
});

const renderCheckout = () => {
  const div = document.createElement('div');
  act(() => {
    ReactDOM.render(
      <MemoryRouter initialEntries={['/checkout/contact-data']}>
        <Route
          path="/checkout/contact-data"
          render={props => (
            <ContactData
              {...props}
              ingredients={{ salad: 1 }}
              price={4.5}
              user={{ uid: 'test-user' }}
            />
          )}
        />
        <Route
          path="/orders"
          render={props => <Orders {...props} user={{ uid: 'test-user' }} />}
        />
      </MemoryRouter>,
      div
    );
  });
  return div;
};

const fillOrderForm = div => {
  const values = {
    'Your Name': 'Burger Tester',
    Street: '1 Main Street',
    'ZIP Code': '12345',
    Country: 'US',
    Mail: 'tester@example.com'
  };

  act(() => {
    Object.entries(values).forEach(([placeholder, value]) => {
      const input = div.querySelector(`[placeholder="${placeholder}"]`);
      Simulate.change(input, { target: { value } });
    });
  });
};

it('shows Firebase errors when saving an order fails', async () => {
  post.mockRejectedValueOnce({
    response: { data: { error: 'Permission denied' } },
    message: 'Request failed'
  });
  const div = renderCheckout();
  fillOrderForm(div);

  await act(async () => Simulate.submit(div.querySelector('form')));

  expect(post).toHaveBeenCalledWith(
    '/orders/test-user.json',
    expect.objectContaining({ price: 4.5 })
  );
  expect(div.textContent).toContain('Order could not be saved: Permission denied');
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});

it('shows confirmation and the user order list after saving successfully', async () => {
  post.mockResolvedValueOnce({ data: { name: 'order-id' } });
  get.mockResolvedValueOnce({ data: { 'order-id': { ingredients: { salad: 1 }, price: 4.5 } } });
  const div = renderCheckout();
  fillOrderForm(div);

  await act(async () => Simulate.submit(div.querySelector('form')));

  expect(div.textContent).toContain('Order placed successfully.');
  expect(get).toHaveBeenCalledWith('orders/test-user.json');
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});
