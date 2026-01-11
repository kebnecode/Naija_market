import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Modal, Form } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FiPackage, FiEye, FiCheckCircle, FiTruck, FiBox, FiXCircle, FiRefreshCw } from 'react-icons/fi';
import axios from 'axios';
import Swal from 'sweetalert2';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [status, setStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/admin/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setOrders(response.data.orders);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const handleShowModal = (order) => {
    setSelectedOrder(order);
    setStatus(order.orderStatus);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const handleStatusChange = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/admin/orders/${selectedOrder.id}/status`, {
        status: status
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      Swal.fire('Updated!', 'Order status has been updated.', 'success');
      fetchOrders(); // Refresh the list
      handleCloseModal();
    } catch (error) {
      console.error('Error updating order status:', error);
      Swal.fire('Error!', 'Failed to update order status.', 'error');
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'PENDING':
        return 'warning';
      case 'CONFIRMED':
        return 'info';
      case 'PROCESSING':
        return 'primary';
      case 'SHIPPED':
        return 'secondary';
      case 'DELIVERED':
        return 'success';
      case 'CANCELLED':
        return 'danger';
      case 'RETURNED':
        return 'dark';
      default:
        return 'secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <FiRefreshCw />;
      case 'CONFIRMED':
        return <FiCheckCircle />;
      case 'PROCESSING':
        return <FiBox />;
      case 'SHIPPED':
        return <FiTruck />;
      case 'DELIVERED':
        return <FiPackage />;
      case 'CANCELLED':
        return <FiXCircle />;
      case 'RETURNED':
        return <FiXCircle />;
      default:
        return <FiPackage />;
    }
  };

  const filteredOrders = orders.filter(order =>
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container fluid className="py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Row className="mb-4">
          <Col>
            <h2>Manage Orders</h2>
            <p className="text-muted">View and manage customer orders</p>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col md={6}>
            <div className="input-group">
              <span className="input-group-text">
                <FiPackage />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search orders by number, customer name, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </Col>
        </Row>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-nigeria-green" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <Row>
            <Col>
              <Card>
                <Card.Body>
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>Order #</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Payment</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order.id}>
                          <td>{order.orderNumber}</td>
                          <td>
                            <div>{order.user?.fullName}</div>
                            <small className="text-muted">{order.user?.email}</small>
                          </td>
                          <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td>₦{order.totalAmount?.toLocaleString()}</td>
                          <td>
                            <Badge bg={getStatusVariant(order.orderStatus)}>
                              {getStatusIcon(order.orderStatus)}
                              <span className="ms-1">{order.orderStatus}</span>
                            </Badge>
                          </td>
                          <td>
                            <Badge bg={order.paymentStatus === 'SUCCESS' ? 'success' : 'warning'}>
                              {order.paymentStatus}
                            </Badge>
                          </td>
                          <td>
                            <Button 
                              variant="outline-primary" 
                              size="sm" 
                              className="me-2"
                              onClick={() => handleShowModal(order)}
                            >
                              <FiEye className="me-1" />
                              View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  {filteredOrders.length === 0 && (
                    <div className="text-center py-5">
                      <p className="text-muted">No orders found</p>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </motion.div>

      {/* Order Detail Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Order Details - {selectedOrder?.orderNumber}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <>
              <Row>
                <Col md={6}>
                  <h6>Customer Information</h6>
                  <p>
                    <strong>Name:</strong> {selectedOrder.user?.fullName}<br />
                    <strong>Email:</strong> {selectedOrder.user?.email}<br />
                    <strong>Phone:</strong> {selectedOrder.user?.phoneNumber}
                  </p>
                </Col>
                <Col md={6}>
                  <h6>Order Information</h6>
                  <p>
                    <strong>Order Number:</strong> {selectedOrder.orderNumber}<br />
                    <strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}<br />
                    <strong>Status:</strong> {selectedOrder.orderStatus}<br />
                    <strong>Payment:</strong> {selectedOrder.paymentStatus}
                  </p>
                </Col>
              </Row>

              <h6>Shipping Address</h6>
              <p>
                {selectedOrder.shippingAddress?.streetAddress},<br />
                {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state}, {selectedOrder.shippingAddress?.postalCode}<br />
                {selectedOrder.shippingAddress?.country}
              </p>

              <h6>Order Items</h6>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.orderItems?.map((item) => (
                    <tr key={item.id}>
                      <td>{item.product?.name}</td>
                      <td>₦{item.price?.toLocaleString()}</td>
                      <td>{item.quantity}</td>
                      <td>₦{item.totalPrice?.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <Row>
                <Col md={6}>
                  <h6>Order Totals</h6>
                  <p>
                    <strong>Subtotal:</strong> ₦{selectedOrder.totalAmount?.toLocaleString()}<br />
                    <strong>Tax:</strong> ₦{selectedOrder.taxAmount?.toLocaleString() || '0.00'}<br />
                    <strong>Shipping:</strong> ₦{selectedOrder.shippingCost?.toLocaleString() || '0.00'}<br />
                    <strong>Discount:</strong> ₦{selectedOrder.discountAmount?.toLocaleString() || '0.00'}<br />
                    <strong>Total:</strong> ₦{selectedOrder.totalAmount?.toLocaleString()}
                  </p>
                </Col>
                <Col md={6}>
                  <h6>Update Status</h6>
                  <Form.Group>
                    <Form.Label>New Status</Form.Label>
                    <Form.Select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="PENDING">Pending</option>
                      <option value="CONFIRMED">Confirmed</option>
                      <option value="PROCESSING">Processing</option>
                      <option value="SHIPPED">Shipped</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                      <option value="RETURNED">Returned</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="nigeria" onClick={handleStatusChange}>
            Update Status
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AdminOrders;