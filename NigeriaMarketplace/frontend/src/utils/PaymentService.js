import axios from 'axios';

class PaymentService {
  // Paystack Integration
  async initializePaystackPayment(amount, email, callback) {
    try {
      // In a real application, you would call your backend to get the Paystack initialization data
      // For now, we'll simulate the process
      
      // Create a Paystack script element
      const script = document.createElement('script');
      script.src = 'https://js.paystack.co/v1/inline.js';
      script.async = true;
      document.body.appendChild(script);

      // Wait for the script to load
      script.onload = () => {
        const handler = window.PaystackPop.setup({
          key: process.env.REACT_APP_PAYSTACK_PUBLIC_KEY || 'pk_test_your_paystack_key_here',
          email: email,
          amount: amount * 100, // Paystack expects amount in kobo
          currency: 'NGN',
          ref: '' + Math.floor((Math.random() * 1000000000) + 1), // generates a pseudo unique reference
          metadata: {
             custom_fields: [
                {
                    display_name: "Order Number",
                    variable_name: "order_number",
                    value: "123456"
                }
             ]
          },
          callback: function(response){
              // after due validation at Paystack servers, this callback will be called
              callback({ status: 'success', reference: response.reference, gateway_response: response });
          },
          onClose: function(){
              // this would be called when the user closes the payment modal
              callback({ status: 'cancelled' });
          }
        });
        handler.openIframe();
      };
    } catch (error) {
      console.error('Error initializing Paystack payment:', error);
      throw error;
    }
  }

  // Monify Integration (Simulated)
  async initializeMonifyPayment(amount, email, callback) {
    try {
      // Simulate Monify payment initialization
      // In a real app, you would integrate with Monify's API
      console.log(`Initializing Monify payment for ${email}, amount: ${amount}`);
      
      // Simulate a successful payment
      setTimeout(() => {
        callback({
          status: 'success',
          transactionId: `MON_${Math.floor(Math.random() * 1000000)}`,
          reference: `MON_REF_${Math.floor(Math.random() * 1000000)}`
        });
      }, 2000);
    } catch (error) {
      console.error('Error initializing Monify payment:', error);
      throw error;
    }
  }

  // Remitta Integration (Simulated)
  async initializeRemittaPayment(amount, email, callback) {
    try {
      // Simulate Remitta payment initialization
      // In a real app, you would integrate with Remitta's API
      console.log(`Initializing Remitta payment for ${email}, amount: ${amount}`);
      
      // Simulate a successful payment
      setTimeout(() => {
        callback({
          status: 'success',
          transactionId: `REM_${Math.floor(Math.random() * 1000000)}`,
          reference: `REM_REF_${Math.floor(Math.random() * 1000000)}`
        });
      }, 2000);
    } catch (error) {
      console.error('Error initializing Remitta payment:', error);
      throw error;
    }
  }

  // Wallet Payment (Internal)
  async processWalletPayment(userId, amount) {
    try {
      // In a real application, this would check user's wallet balance and deduct the amount
      const response = await axios.post('/api/payments/wallet', {
        userId,
        amount,
        currency: 'NGN'
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error processing wallet payment:', error);
      throw error;
    }
  }

  // Process payment based on method
  async processPayment(paymentMethod, amount, email, userId, orderDetails) {
    switch (paymentMethod.toUpperCase()) {
      case 'PAYSTACK':
        return new Promise((resolve) => {
          this.initializePaystackPayment(amount, email, (result) => {
            if (result.status === 'success') {
              // Complete the order in our system
              this.completeOrder(orderDetails, result).then(resolve);
            } else {
              resolve({ status: result.status, message: 'Payment cancelled' });
            }
          });
        });
      case 'MONIFY':
        return new Promise((resolve) => {
          this.initializeMonifyPayment(amount, email, (result) => {
            if (result.status === 'success') {
              this.completeOrder(orderDetails, result).then(resolve);
            } else {
              resolve({ status: result.status, message: 'Payment failed' });
            }
          });
        });
      case 'REMITTA':
        return new Promise((resolve) => {
          this.initializeRemittaPayment(amount, email, (result) => {
            if (result.status === 'success') {
              this.completeOrder(orderDetails, result).then(resolve);
            } else {
              resolve({ status: result.status, message: 'Payment failed' });
            }
          });
        });
      case 'WALLET':
        return this.processWalletPayment(userId, amount);
      case 'CASH_ON_DELIVERY':
        return this.processCashOnDelivery(orderDetails);
      default:
        throw new Error('Invalid payment method');
    }
  }

  // Complete the order after successful payment
  async completeOrder(orderDetails, paymentResult) {
    try {
      // Update the order with payment information
      const response = await axios.put(`/api/orders/${orderDetails.id}/complete`, {
        paymentStatus: 'SUCCESS',
        transactionId: paymentResult.transactionId || paymentResult.reference,
        paymentGatewayResponse: JSON.stringify(paymentResult)
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error completing order:', error);
      throw error;
    }
  }

  // Process Cash on Delivery
  async processCashOnDelivery(orderDetails) {
    try {
      // For COD, we just need to update the order status
      const response = await axios.put(`/api/orders/${orderDetails.id}/cod`, {
        paymentStatus: 'PENDING',
        paymentMethod: 'CASH_ON_DELIVERY'
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      return {
        status: 'success',
        message: 'Order placed successfully. Payment will be collected on delivery.',
        order: response.data
      };
    } catch (error) {
      console.error('Error processing COD:', error);
      throw error;
    }
  }
}

export default new PaymentService();