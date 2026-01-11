import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiUser, FiDollarSign, FiPackage, FiBarChart2 } from 'react-icons/fi';
import axios from 'axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/admin/dashboard-stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setStats(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      setLoading(false);
    }
  };

  const statsData = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: <FiUser size={30} />,
      color: 'primary'
    },
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: <FiShoppingBag size={30} />,
      color: 'success'
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: <FiPackage size={30} />,
      color: 'info'
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders,
      icon: <FiBarChart2 size={30} />,
      color: 'warning'
    }
  ];

  return (
    <Container fluid className="py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Row>
          <Col>
            <h2>Admin Dashboard</h2>
            <p className="text-muted">Welcome back! Here's what's happening with your marketplace.</p>
          </Col>
        </Row>

        <Row className="mb-4">
          {statsData.map((stat, index) => (
            <Col md={3} sm={6} key={index} className="mb-3">
              <motion.div
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <Card.Title className="h6">{stat.title}</Card.Title>
                        <Card.Text className="display-6 fw-bold mb-0">
                          {stat.value}
                        </Card.Text>
                      </div>
                      <div className={`text-${stat.color}`}>
                        {stat.icon}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        <Row>
          <Col lg={8}>
            <Card className="mb-4">
              <Card.Header>
                <h5 className="mb-0">Recent Activity</h5>
              </Card.Header>
              <Card.Body>
                <ListGroup variant="flush">
                  <ListGroup.Item>
                    <div className="d-flex justify-content-between">
                      <div>
                        <strong>New Order</strong> - Order #ORD-123456
                      </div>
                      <small className="text-muted">2 hours ago</small>
                    </div>
                    <small className="text-muted">Customer: John Doe</small>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <div className="d-flex justify-content-between">
                      <div>
                        <strong>New Product</strong> - iPhone 14 Pro
                      </div>
                      <small className="text-muted">5 hours ago</small>
                    </div>
                    <small className="text-muted">Seller: TechStore</small>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <div className="d-flex justify-content-between">
                      <div>
                        <strong>New User</strong> - Jane Smith
                      </div>
                      <small className="text-muted">1 day ago</small>
                    </div>
                    <small className="text-muted">Email: jane@example.com</small>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <div className="d-flex justify-content-between">
                      <div>
                        <strong>Order Shipped</strong> - Order #ORD-123455
                      </div>
                      <small className="text-muted">2 days ago</small>
                    </div>
                    <small className="text-muted">Tracking: TRK-789012</small>
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="mb-4">
              <Card.Header>
                <h5 className="mb-0">Quick Actions</h5>
              </Card.Header>
              <Card.Body>
                <ListGroup>
                  <ListGroup.Item action href="/admin/products">
                    Manage Products
                  </ListGroup.Item>
                  <ListGroup.Item action href="/admin/orders">
                    View Orders
                  </ListGroup.Item>
                  <ListGroup.Item action href="/admin/users">
                    Manage Users
                  </ListGroup.Item>
                  <ListGroup.Item action href="/admin/categories">
                    Manage Categories
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>

            <Card>
              <Card.Header>
                <h5 className="mb-0">System Status</h5>
              </Card.Header>
              <Card.Body>
                <ListGroup variant="flush">
                  <ListGroup.Item>
                    <div className="d-flex justify-content-between">
                      <span>Server Status</span>
                      <span className="badge bg-success">Online</span>
                    </div>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <div className="d-flex justify-content-between">
                      <span>Database</span>
                      <span className="badge bg-success">Connected</span>
                    </div>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <div className="d-flex justify-content-between">
                      <span>API Status</span>
                      <span className="badge bg-success">Operational</span>
                    </div>
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </motion.div>
    </Container>
  );
};

export default AdminDashboard;