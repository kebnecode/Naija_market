import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import Payment from './Payment';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [errors, setErrors] = useState({});
  const [showPayment, setShowPayment] = useState(false);
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCartAndAddresses();
  }, []);

  const fetchCartAndAddresses = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      // Fetch cart items
      const cartResponse = await axios.get('/api/cart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setCartItems(cartResponse.data);

      // Fetch user addresses
      const addressResponse = await axios.get('/api/addresses', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setAddresses(addressResponse.data);

      if (addressResponse.data.length > 0) {
        // Select default address or first address
        const defaultAddress = addressResponse.data.find(addr => addr.isDefault) || addressResponse.data[0];
        setSelectedAddress(defaultAddress.id);
      }

      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setLoading(false);
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.075; // 7.5% VAT
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      setErrors({ address: 'Please select an address' });
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('/api/orders', {
        addressId: selectedAddress,
        paymentMethod: 'PENDING' // We'll set the actual payment method after user selects it
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      // Set the order and show payment modal
      setOrder(response.data);
      setShowPayment(true);
    } catch (error) {
      console.error('Error placing order:', error);
      Swal.fire({
        icon: 'error',
        title: 'Order Failed',
        text: error.response?.data?.message || 'An error occurred while placing your order. Please try again.',
      });
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-nigeria-green" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <Container className="py-5 text-center">
        <h3>Your cart is empty</h3>
        <p>Please add items to your cart before proceeding to checkout.</p>
        <Button variant="nigeria" onClick={() => navigate('/products')}>
          Continue Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Row>
          <Col lg={8}>
            <Card className="mb-4">
              <Card.Header className="bg-light">
                <h5 className="mb-0">Delivery Address</h5>
              </Card.Header>
              <Card.Body>
                {addresses.length === 0 ? (
                  <Alert variant="warning">
                    You don't have any saved addresses. Please add an address first.
                  </Alert>
                ) : (
                  <Form>
                    {addresses.map((address) => (
                      <Form.Check
                        key={address.id}
                        type="radio"
                        id={`address-${address.id}`}
                        name="address"
                        label={`${address.streetAddress}, ${address.city}, ${address.state}`}
                        checked={selectedAddress === address.id}
                        onChange={() => setSelectedAddress(address.id)}
                      />
                    ))}
                    {errors.address && (
                      <div className="text-danger mt-2">{errors.address}</div>
                    )}
                  </Form>
                )}
                <Button variant="outline-secondary" className="mt-3">
                  Add New Address
                </Button>
              </Card.Body>
            </Card>

            {showPayment ? (
              <Payment 
                order={order}
                onSuccess={(result) => {
                  Swal.fire({
                    icon: 'success',
                    title: 'Payment Successful!',
                    text: result.message || 'Your payment was processed successfully.',
                    confirmButtonText: 'View Order'
                  }).then(() => {
                    navigate(`/order/${order.id}`);
                  });
                }}
                onCancel={() => {
                  setShowPayment(false);
                  setOrder(null);
                }}
              />
            ) : (
              <Card>
                <Card.Header className="bg-light">
                  <h5 className="mb-0">Payment Method</h5>
                </Card.Header>
                <Card.Body>
                  <p>Select an address and click "Place Order" to proceed with payment.</p>
                </Card.Body>
              </Card>
            )}
          </Col>

          <Col lg={4}>
            <Card className="sticky-top" style={{ top: '20px' }}>
              <Card.Header className="bg-light">
                <h5 className="mb-0">Order Summary</h5>
              </Card.Header>
              <Card.Body>
                {cartItems.map((item) => (
                  <div key={item.id} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                    <img 
                      src={item.product.imageUrls?.split(',')[0] || '/placeholder-product.jpg'} 
                      alt={item.product.name} 
                      className="cart-item-image me-3"
                      onError={(e) => {
                        e.target.src = '/placeholder-product.jpg';
                      }}
                    />
                    <div className="flex-grow-1">
                      <div className="fw-bold">{item.product.name}</div>
                      <div className="text-muted">
                        {item.quantity} x ₦{item.product.price?.toLocaleString()}
                      </div>
                    </div>
                    <div className="fw-bold">
                      ₦{(item.product.price * item.quantity)?.toLocaleString()}
                    </div>
                  </div>
                ))}

                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <strong>₦{calculateSubtotal()?.toLocaleString()}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax (7.5%):</span>
                  <strong>₦{calculateTax()?.toLocaleString()}</strong>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span>Total:</span>
                  <strong className="text-nigeria-green fs-5">
                    ₦{calculateTotal()?.toLocaleString()}
                  </strong>
                </div>
                
                <Button 
                  variant="nigeria" 
                  className="w-100 py-3"
                  onClick={handlePlaceOrder}
                  disabled={!selectedAddress || showPayment}
                >
                  {showPayment ? 'Processing Payment...' : 'Place Order'}
                </Button>
                
                <Button 
                  variant="outline-secondary" 
                  className="w-100 mt-2"
                  onClick={() => navigate('/cart')}
                >
                  Back to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </motion.div>
    </Container>
  );
};

export default Checkout;