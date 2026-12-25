import React, { Component } from 'react';

import Order from '../../components/Order/Order';
import axios from '../../axios-orders';
import withErrorHandler from '../../hoc/withErrorHandler/withErrorHandler';

class Orders extends Component {
  state = {
    orders: [],
    loading: true
  }

  componentDidMount() {
    axios.get(`orders/${encodeURIComponent(this.props.user.uid)}.json`)
      .then(res => {
        const fetchedOrders = [];
        for (let key in (res.data || {})) {
          fetchedOrders.push({
            ...res.data[key],
            id: key
          });
        }
        this.setState({loading: false, orders: fetchedOrders});
      })
      .catch(err => {
        this.setState({ loading: false, error: err.message });
      });
  }

  render() {
    return (
      <div>
        {this.props.location.state?.orderSubmitted && (
          <p role="status">Order placed successfully.</p>
        )}
        {this.state.error && (
          <p role="alert">
            Could not load orders: {this.state.error}. Check your Firebase
            connection and database rules, then reload the page.
          </p>
        )}
        {this.state.orders.map(order => (
          <Order 
            key={order.id}
            ingredients={order.ingredients}
            price={+order.price} />
        ))}
      </div>
    );
  }
}

export default withErrorHandler(Orders, axios);