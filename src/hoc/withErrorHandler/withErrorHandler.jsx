import React, { Component, Fragment } from 'react';

import Modal from '../../components/UI/Modal/Modal';

const withErrorHandler = (WrappedComponent, axios) => {
  return class extends Component {
    state = {
      error: null
    }

    constructor(props) {
      super(props);
      this.unmounted = false;
      this.reqInterceptor = axios.interceptors.request.use(req => {
        if (!this.unmounted) {
          this.setState({error: null});
        }
        return req;
      });
      this.resInterceptor = axios.interceptors.response.use(res => res, error => {
        if (!this.unmounted) {
          this.setState({error: error});
        }
      });
    }

    componentWillUnmount() {
      this.unmounted = true;
      axios.interceptors.request.eject(this.reqInterceptor);
      axios.interceptors.response.eject(this.resInterceptor);
    } 

    errorConfirmHandler = () => {
      this.setState({error: null});
    }

    render() {
      return (
        <Fragment>
          <Modal 
            show={this.state.error}
            modalClosed={this.errorConfirmHandler}>
            {this.state.error ? this.state.error.message : null}
          </Modal>
          <WrappedComponent {...this.props} />
        </Fragment>
      );
    }
  } 
}

export default withErrorHandler;