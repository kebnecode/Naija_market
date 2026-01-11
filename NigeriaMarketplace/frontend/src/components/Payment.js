import React, { useState, useEffect } from 'react';
import { Card, Button, Form, Alert, Row, Col } from 'react-bootstrap';
import { FiCreditCard, FiSmartphone, FiDollarSign, FiLoader } from 'react-icons/fi';
import PaymentService from '../utils/PaymentService';
import Swal from 'sweetalert2';

const Payment = ({ order, onSuccess, onCancel }) => {
  const [paymentMethod, setPaymentMethod] = useState('PAYSTACK');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [walletBalance, setWalletBalance] = useState(0);

  useEffect(() => {
    // Fetch user wallet balance if needed
    fetchWalletBalance();
  }, []);

  const fetchWalletBalance = async () => {
    try {
      // In a real app, this would fetch the user's wallet balance
      // For now, we'll simulate it
      setWalletBalance(50000); // 50,000 NGN
    } catch (error) {
      console.error('Error fetching wallet balance:', error);
    }
  };

  const handlePayment = async () => {
    if (!order) {
      setError('No order details available');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await PaymentService.processPayment(
        paymentMethod,
        order.totalAmount,
        order.user.email,
        order.user.id,
        order
      );

      if (result.status === 'success') {
        Swal.fire({
          icon: 'success',
          title: 'Payment Successful!',
          text: result.message || 'Your payment was processed successfully.',
        });
        onSuccess(result);
      } else {
        setError(result.message || 'Payment failed. Please try again.');
      }
    } catch (err) {
      console.error('Payment error:', err);
      setError('An error occurred while processing your payment. Please try again.');
      Swal.fire({
        icon: 'error',
        title: 'Payment Failed',
        text: 'An error occurred while processing your payment. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    {
      id: 'PAYSTACK',
      name: 'Paystack',
      icon: <FiCreditCard />,
      description: 'Pay securely with debit/credit cards or bank transfer'
    },
    {
      id: 'MONIFY',
      name: 'Monify',
      icon: <FiSmartphone />,
      description: 'Alternative payment gateway'
    },
    {
      id: 'REMITTA',
      name: 'Remitta',
      icon: <FiDollarSign />,
      description: 'Popular Nigerian payment solution'
    },
    {
      id: 'WALLET',
      name: 'Wallet',
      icon: <FiDollarSign />,
      description: `Pay with your wallet balance (₦${walletBalance.toLocaleString()})`
    },
    {
      id: 'CASH_ON_DELIVERY',
      name: 'Cash on Delivery',
      icon: <FiDollarSign />,
      description: 'Pay when you receive your order'
    }
  ];

  if (!order) {
    return (
      <Alert variant="warning">
        No order details available for payment.
      </Alert>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-light">
        <h5 className="mb-0">Payment Method</h5>
      </Card.Header>
      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        
        <Form>
          <Row>
            {paymentMethods.map((method) => (
              <Col md={6} key={method.id} className="mb-3">
                <Form.Check
                  type="radio"
                  id={`payment-${method.id}`}
                  name="paymentMethod"
                  label={
                    <div className="d-flex align-items-center">
                      <span className="me-2">{method.icon}</span>
                      <div>
                        <div className="fw-bold">{method.name}</div>
                        <small className="text-muted">{method.description}</small>
                      </div>
                    </div>
                  }
                  checked={paymentMethod === method.id}
                  onChange={() => setPaymentMethod(method.id)}
                  disabled={loading}
                />
              </Col>
            ))}
          </Row>
          
          {paymentMethod === 'WALLET' && walletBalance < order.totalAmount && (
            <Alert variant="warning">
              Your wallet balance (₦{walletBalance.toLocaleString()}) is insufficient for this purchase (₦{order.totalAmount.toLocaleString()}).
            </Alert>
          )}
          
          <div className="d-grid gap-2 mt-4">
            <Button 
              variant="nigeria" 
              size="lg"
              onClick={handlePayment}
              disabled={loading || (paymentMethod === 'WALLET' && walletBalance < order.totalAmount)}
            >
              {loading ? (
                <>
                  <FiLoader className="me-2 spin" />
                  Processing Payment...
                </>
              ) : (
                `Pay ₦${order.totalAmount?.toLocaleString()}`
              )}
            </Button>
            
            <Button 
              variant="outline-secondary" 
              onClick={onCancel}
              disabled={loading}
            >
              Cancel Payment
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default Payment;