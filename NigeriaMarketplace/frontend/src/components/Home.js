import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Carousel, Button, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiTruck, FiShield, FiAward } from 'react-icons/fi';
import ApiService from '../services/ApiService';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await ApiService.getFeaturedProducts();
      
      // Handle different response structures for featured products
      if (Array.isArray(response.data)) {
        // Direct array response from /api/products/featured
        setFeaturedProducts(response.data);
      } else if (response.data && response.data.products !== undefined) {
        // Paginated response
        setFeaturedProducts(response.data.products || []);
      } else {
        // Fallback - just in case
        setFeaturedProducts([]);
      }
      
      setLoading(false);
    } catch (err) {
      setError('Failed to load featured products');
      setLoading(false);
      console.error(err);
    }
  };

  // Mock carousel images for banner
  const carouselImages = [
    'https://images.unsplash.com/photo-1607082350899-7e105aa88d38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  ];

  const services = [
    {
      icon: <FiShoppingBag size={30} />,
      title: 'Wide Selection',
      description: 'Shop from thousands of products from trusted sellers across Nigeria'
    },
    {
      icon: <FiTruck size={30} />,
      title: 'Fast Delivery',
      description: 'Get your products delivered quickly and safely to your doorstep'
    },
    {
      icon: <FiShield size={30} />,
      title: 'Secure Payments',
      description: 'Multiple secure payment options for your peace of mind'
    },
    {
      icon: <FiAward size={30} />,
      title: 'Quality Guarantee',
      description: 'We ensure quality products from verified sellers'
    }
  ];

  // Helper function to convert placeholder URLs to local base64 placeholders
  const getValidImageUrl = (url) => {
    if (!url) return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWVlIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
    
    // Check if it's a placeholder URL that might fail to load
    if (url.includes('via.placeholder.com') || url.includes('placeholder.com')) {
      // Extract text from the URL to show in our local placeholder
      const textMatch = url.match(/text=([^&]*)/);
      const text = textMatch ? decodeURIComponent(textMatch[1]).replace('+', ' ') : 'No Image';
      
      // Create a simple SVG with the extracted text
      const svgString = `<svg width="300" height="200" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" font-family="Arial" font-size="14" fill="#999" text-anchor="middle" dy=".3em">${text}</text></svg>`;
      return `data:image/svg+xml;base64,${btoa(svgString)}`;
    }
    return url;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Carousel */}
      <Carousel fade className="mb-5">
        {carouselImages.map((img, index) => (
          <Carousel.Item key={index}>
            <div 
              style={{
                height: '500px',
                backgroundImage: `url(${img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div 
                className="d-flex align-items-center justify-content-center h-100"
                style={{ background: 'rgba(0,0,0,0.4)' }}
              >
                <div className="text-center text-white">
                  <motion.h1 
                    className="display-4 fw-bold"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    Welcome to Nigeria Marketplace
                  </motion.h1>
                  <motion.p 
                    className="lead"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    Shop millions of products from trusted sellers across Nigeria
                  </motion.p>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Button variant="nigeria" size="lg" className="me-3">
                      Shop Now
                    </Button>
                    <Button variant="outline-light" size="lg">
                      Learn More
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Services Section */}
      <Container className="my-5">
        <Row className="text-center mb-5">
          <Col>
            <h2 className="text-nigeria-green">Why Choose Nigeria Marketplace?</h2>
            <p className="text-muted">We provide the best shopping experience for Nigerians</p>
          </Col>
        </Row>
        <Row>
          {services.map((service, index) => (
            <Col md={3} sm={6} key={index} className="mb-4">
              <motion.div
                whileHover={{ y: -10 }}
                className="text-center p-4 rounded shadow-sm h-100"
              >
                <div className="text-nigeria-green mb-3">
                  {service.icon}
                </div>
                <h5>{service.title}</h5>
                <p className="text-muted">{service.description}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Featured Products */}
      <Container className="my-5">
        <Row className="align-items-center mb-4">
          <Col>
            <h2 className="text-nigeria-green">Featured Products</h2>
            <p className="text-muted">Handpicked products just for you</p>
          </Col>
          <Col className="text-end">
            <Button variant="nigeria" href="/products">
              View All Products
            </Button>
          </Col>
        </Row>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-nigeria-green" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <Row>
            {featuredProducts.slice(0, 4).map((product, index) => (
              <Col md={3} sm={6} key={product.id} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="card-product h-100 position-relative" style={{ height: '100%' }}>
                    {product.isFeatured && (
                      <div className="featured-badge">Featured</div>
                    )}
                    <div className="image-container" style={{ height: '200px', overflow: 'hidden' }}>
                      <Card.Img 
                        variant="top" 
                        src={getValidImageUrl(product.imageUrls ? product.imageUrls.split(',')[0] : null)} 
                        className="product-image"
                        style={{ height: '200px', objectFit: 'cover', width: '100%' }}
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWVlIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
                          e.target.style.display = 'block';
                        }}
                        onLoad={(e) => {
                          e.target.style.display = 'block';
                        }}
                      />
                    </div>
                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="fs-6">{product.name}</Card.Title>
                      <Card.Text className="text-muted small">
                        {product.description?.substring(0, 60)}...
                      </Card.Text>
                      <div className="mt-auto">
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-bold text-nigeria-green">
                            ₦{product.price?.toLocaleString()}
                          </span>
                          <div className="rating-stars">
                            {'★'.repeat(Math.floor(product.averageRating || 0))}
                            {'☆'.repeat(5 - Math.floor(product.averageRating || 0))}
                            <small className="ms-1">({product.totalReviews || 0})</small>
                          </div>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {/* Call to Action */}
      <Container className="my-5 py-5 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-nigeria-green mb-4">Ready to Start Shopping?</h2>
          <p className="lead mb-4">Join millions of satisfied customers on Nigeria's #1 marketplace</p>
          <Button variant="nigeria" size="lg" href="/register">
            Join Now - It's Free!
          </Button>
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default Home;