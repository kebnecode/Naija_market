import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Image, Carousel, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiShare2, FiStar, FiPlus, FiMinus } from 'react-icons/fi';
import axios from 'axios';
import Swal from 'sweetalert2';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load product details');
      setLoading(false);
      console.error(err);
    }
  };

  const handleAddToCart = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const cartItem = {
        productId: product.id,
        quantity: quantity
      };

      await axios.post('/api/cart', cartItem, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      Swal.fire({
        icon: 'success',
        title: 'Added to Cart!',
        text: `${product.name} has been added to your cart.`,
        confirmButtonText: 'View Cart',
        showCancelButton: true,
        cancelButtonText: 'Continue Shopping'
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/cart');
        }
      });
    } catch (err) {
      console.error('Error adding to cart:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to add product to cart. Please try again.',
      });
    }
  };

  const increaseQuantity = () => {
    if (quantity < product.stockQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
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

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (!product) {
    return <Alert variant="warning">Product not found</Alert>;
  }

  const images = product.imageUrls ? product.imageUrls.split(',') : ['/placeholder-product.jpg'];

  return (
    <Container className="py-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Row>
          {/* Product Images */}
          <Col lg={6}>
            <div className="mb-3">
              <Image
                src={images[selectedImageIndex]}
                alt={product.name}
                fluid
                className="rounded shadow-sm"
                onError={(e) => {
                  e.target.src = '/placeholder-product.jpg';
                }}
              />
            </div>
            <Row>
              {images.map((img, index) => (
                <Col xs={3} key={index} className="mb-2">
                  <Image
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    fluid
                    className={`cursor-pointer rounded ${selectedImageIndex === index ? 'border border-success' : ''}`}
                    onClick={() => setSelectedImageIndex(index)}
                    onError={(e) => {
                      e.target.src = '/placeholder-product.jpg';
                    }}
                  />
                </Col>
              ))}
            </Row>
          </Col>

          {/* Product Info */}
          <Col lg={6}>
            <div className="mb-4">
              <h1 className="fw-bold">{product.name}</h1>
              <div className="d-flex align-items-center mb-3">
                <div className="rating-stars me-2">
                  {'★'.repeat(Math.floor(product.averageRating || 0))}
                  {'☆'.repeat(5 - Math.floor(product.averageRating || 0))}
                </div>
                <span>({product.totalReviews || 0} reviews)</span>
              </div>
              <p className="h3 text-nigeria-green fw-bold">₦{product.price?.toLocaleString()}</p>
              {product.discountPrice && (
                <p className="text-muted text-decoration-line-through">
                  ₦{product.discountPrice.toLocaleString()}
                </p>
              )}
              <p className={`badge ${product.stockQuantity > 0 ? 'bg-success' : 'bg-danger'} mb-3`}>
                {product.stockQuantity > 0 ? 'In Stock' : 'Out of Stock'}
              </p>
            </div>

            <div className="mb-4">
              <h5>Description</h5>
              <p>{product.description}</p>
            </div>

            <div className="mb-4">
              <h5>Specifications</h5>
              <ul className="list-unstyled">
                <li><strong>SKU:</strong> {product.sku}</li>
                <li><strong>Category:</strong> {product.category?.name}</li>
                <li><strong>Seller:</strong> {product.seller?.fullName || product.seller?.username}</li>
                <li><strong>Available:</strong> {product.stockQuantity} units</li>
              </ul>
            </div>

            <div className="d-flex align-items-center mb-4">
              <div className="input-group w-auto">
                <Button 
                  variant="outline-secondary" 
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                >
                  <FiMinus />
                </Button>
                <input
                  type="text"
                  className="form-control text-center"
                  value={quantity}
                  readOnly
                  style={{ width: '60px' }}
                />
                <Button 
                  variant="outline-secondary" 
                  onClick={increaseQuantity}
                  disabled={quantity >= product.stockQuantity}
                >
                  <FiPlus />
                </Button>
              </div>
              <div className="ms-3">
                <Button 
                  variant="nigeria" 
                  size="lg" 
                  className="me-2"
                  onClick={handleAddToCart}
                  disabled={product.stockQuantity <= 0}
                >
                  <FiShoppingCart className="me-2" />
                  Add to Cart
                </Button>
                <Button variant="outline-secondary" size="lg">
                  <FiHeart className="me-2" />
                  Wishlist
                </Button>
              </div>
            </div>

            <div className="d-flex gap-2">
              <Button variant="outline-secondary">
                <FiShare2 className="me-2" />
                Share
              </Button>
              <Button variant="outline-secondary">
                Compare
              </Button>
            </div>
          </Col>
        </Row>

        {/* Reviews Section */}
        <Row className="mt-5">
          <Col>
            <h3>Customer Reviews</h3>
            <div className="border-top pt-4">
              <p>No reviews yet. Be the first to review this product!</p>
              {/* In a real app, we would show customer reviews here */}
            </div>
          </Col>
        </Row>
      </motion.div>
    </Container>
  );
};

export default ProductDetail;