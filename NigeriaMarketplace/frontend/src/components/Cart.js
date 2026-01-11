import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Row, Col, Card, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FiTrash2, FiPlus, FiMinus, FiShoppingCart, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await axios.get('/api/cart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setCartItems(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load cart items');
      setLoading(false);
      console.error(err);
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(`/api/cart/${itemId}`, 
        { quantity: newQuantity },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // Update the cart item in the state
      setCartItems(prevItems => 
        prevItems.map(item => 
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
    } catch (err) {
      console.error('Error updating quantity:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to update quantity. Please try again.',
      });
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/cart/${itemId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
      
      Swal.fire({
        icon: 'success',
        title: 'Removed from Cart',
        text: 'Item has been removed from your cart.',
      });
    } catch (err) {
      console.error('Error removing item:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to remove item from cart. Please try again.',
      });
    }
  };

  const clearCart = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete('/api/cart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      setCartItems([]);
      Swal.fire({
        icon: 'success',
        title: 'Cart Cleared',
        text: 'Your cart has been cleared.',
      });
    } catch (err) {
      console.error('Error clearing cart:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to clear cart. Please try again.',
      });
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

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-nigeria-green" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <Container className="py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Row>
          <Col>
            <h2>
              <FiShoppingCart className="me-2" />
              Shopping Cart
            </h2>
            <p className="text-muted">Review and edit items in your cart</p>
          </Col>
        </Row>

        {cartItems.length === 0 ? (
          <Card className="text-center py-5">
            <Card.Body>
              <FiShoppingCart size={60} className="text-muted mb-3" />
              <Card.Title>Your cart is empty</Card.Title>
              <Card.Text className="text-muted">
                Looks like you haven't added anything to your cart yet
              </Card.Text>
              <Button variant="nigeria" onClick={() => navigate('/products')}>
                Continue Shopping
              </Button>
            </Card.Body>
          </Card>
        ) : (
          <Row>
            <Col lg={8}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5>Items in Cart ({cartItems.length})</h5>
                <Button 
                  variant="outline-danger" 
                  size="sm"
                  onClick={clearCart}
                >
                  Clear Cart
                </Button>
              </div>

              <Table responsive>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img 
                            src={item.product.imageUrls?.split(',')[0] || '/placeholder-product.jpg'} 
                            alt={item.product.name} 
                            className="cart-item-image me-3"
                            onError={(e) => {
                              e.target.src = '/placeholder-product.jpg';
                            }}
                          />
                          <div>
                            <div className="fw-bold">{item.product.name}</div>
                            <small className="text-muted">
                              SKU: {item.product.sku}
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>₦{item.product.price?.toLocaleString()}</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Button 
                            size="sm" 
                            variant="outline-secondary"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <FiMinus />
                          </Button>
                          <input
                            type="text"
                            className="form-control text-center mx-2"
                            value={item.quantity}
                            readOnly
                            style={{ width: '60px' }}
                          />
                          <Button 
                            size="sm" 
                            variant="outline-secondary"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stockQuantity}
                          >
                            <FiPlus />
                          </Button>
                        </div>
                      </td>
                      <td>₦{(item.product.price * item.quantity)?.toLocaleString()}</td>
                      <td>
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <FiTrash2 />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Col>

            <Col lg={4}>
              <Card className="sticky-top" style={{ top: '20px' }}>
                <Card.Header className="bg-light">
                  <h5 className="mb-0">Order Summary</h5>
                </Card.Header>
                <Card.Body>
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
                    className="w-100 mb-2"
                    onClick={() => navigate('/checkout')}
                    disabled={cartItems.length === 0}
                  >
                    Proceed to Checkout
                  </Button>
                  
                  <Button 
                    variant="outline-secondary" 
                    className="w-100"
                    onClick={() => navigate('/products')}
                  >
                    <FiArrowLeft className="me-2" />
                    Continue Shopping
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </motion.div>
    </Container>
  );
};

export default Cart;