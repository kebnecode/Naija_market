import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulating fetching user profile data
    const fetchUserProfile = async () => {
      try {
        // In a real app, this would be an API call
        // const response = await apiService.getProfile();
        // setUser(response.data);
        
        // For demo purposes, using mock data
        setTimeout(() => {
          setUser({
            id: 1,
            username: 'john_doe',
            email: 'john@example.com',
            fullName: 'John Doe',
            phoneNumber: '+234 800 000 0000',
            createdAt: new Date().toISOString(),
            profileImageUrl: null
          });
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load profile');
        setLoading(false);
        console.error(err);
      }
    };

    fetchUserProfile();
  }, []);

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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Container className="py-4">
        <Row>
          <Col>
            <h2>My Profile</h2>
            <p className="text-muted">Manage your account settings</p>
          </Col>
        </Row>

        <Row>
          <Col lg={8}>
            <Card className="mb-4">
              <Card.Header className="bg-light">
                <h5 className="mb-0">Personal Information</h5>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Full Name</label>
                      <p className="form-control-plaintext">{user.fullName}</p>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Username</label>
                      <p className="form-control-plaintext">{user.username}</p>
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Email</label>
                      <p className="form-control-plaintext">{user.email}</p>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Phone Number</label>
                      <p className="form-control-plaintext">{user.phoneNumber}</p>
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Member Since</label>
                      <p className="form-control-plaintext">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="mb-4">
              <Card.Header className="bg-light">
                <h5 className="mb-0">Account Actions</h5>
              </Card.Header>
              <Card.Body>
                <Button variant="nigeria" className="w-100 mb-2">
                  Edit Profile
                </Button>
                <Button variant="outline-secondary" className="w-100 mb-2">
                  Change Password
                </Button>
                <Button variant="outline-danger" className="w-100">
                  Delete Account
                </Button>
              </Card.Body>
            </Card>

            <Card>
              <Card.Header className="bg-light">
                <h5 className="mb-0">Order History</h5>
              </Card.Header>
              <Card.Body>
                <p className="text-muted">You have no recent orders.</p>
                <Button variant="nigeria" href="/products" className="w-100">
                  Start Shopping
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default Profile;