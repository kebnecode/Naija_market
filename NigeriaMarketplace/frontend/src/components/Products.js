import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Pagination, Form, Button, Spinner } from 'react-bootstrap';
import { motion } from 'framer-motion';
import ApiService from '../services/ApiService';
import { useSearchParams } from 'react-router-dom';

const Products = () => {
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

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sortBy: searchParams.get('sortBy') || 'id',
    sortOrder: searchParams.get('sortOrder') || 'asc'
  });

  useEffect(() => {
    fetchProducts();
  }, [currentPage, filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let url = `/api/products?page=${currentPage}&size=12&sortBy=${filters.sortBy}&sortDir=${filters.sortOrder}`;
      
      if (searchParams.get('search')) {
        url = `/api/products/search?q=${searchParams.get('search')}&page=${currentPage}&size=12&sortBy=${filters.sortBy}&sortDir=${filters.sortOrder}`;
      } else if (filters.category) {
        url += `&category=${filters.category}`;
      }
      
      if (filters.minPrice || filters.maxPrice) {
        url += `&minPrice=${filters.minPrice || 0}&maxPrice=${filters.maxPrice || 999999}`;
      }

      const response = await ApiService.getProducts({
        page: currentPage,
        size: 12,
        sortBy: filters.sortBy,
        sortDir: filters.sortOrder,
        ...(searchParams.get('search') && { q: searchParams.get('search') }),
        ...(filters.category && { category: filters.category }),
        ...(filters.minPrice && { minPrice: filters.minPrice }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice })
      });
      
      // Handle different response structures based on backend API
      if (response.data && response.data.products !== undefined) {
        // Paginated response from /api/products
        setProducts(response.data.products || []);
        setTotalPages(response.data.totalPages || 0);
        setTotalItems(response.data.totalItems || 0);
      } else if (Array.isArray(response.data)) {
        // Direct array response
        setProducts(response.data);
        setTotalPages(0);
        setTotalItems(response.data.length || 0);
      } else {
        // Fallback - just in case
        setProducts([]);
        setTotalPages(0);
        setTotalItems(0);
      }
      setLoading(false);
    } catch (err) {
      setError('Failed to load products');
      setLoading(false);
      console.error(err);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
    
    // Update URL params
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(filterName, value);
    } else {
      newParams.delete(filterName);
    }
    setSearchParams(newParams);
  };

  const renderPagination = () => {
    const items = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(0, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages - 1, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(0, endPage - maxVisiblePages + 1);
    }

    if (startPage > 0) {
      items.push(
        <Pagination.First key="first" onClick={() => handlePageChange(0)} disabled={currentPage === 0} />
      );
    }

    if (currentPage > 0) {
      items.push(
        <Pagination.Prev key="prev" onClick={() => handlePageChange(currentPage - 1)} />
      );
    }

    for (let number = startPage; number <= endPage; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === currentPage}
          onClick={() => handlePageChange(number)}
        >
          {number + 1}
        </Pagination.Item>
      );
    }

    if (currentPage < totalPages - 1) {
      items.push(
        <Pagination.Next key="next" onClick={() => handlePageChange(currentPage + 1)} />
      );
    }

    if (endPage < totalPages - 1) {
      items.push(
        <Pagination.Last key="last" onClick={() => handlePageChange(totalPages - 1)} disabled={currentPage === totalPages - 1} />
      );
    }

    return <Pagination>{items}</Pagination>;
  };

  return (
    <Container className="py-4">
      <Row>
        {/* Filters Sidebar */}
        <Col lg={3} className="mb-4 mb-lg-0">
          <div className="bg-white p-4 rounded shadow-sm">
            <h5>Filters</h5>
            <hr />
            
            <div className="mb-3">
              <label className="form-label">Sort By</label>
              <Form.Select 
                value={filters.sortBy} 
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="createdAt">Newest</option>
                <option value="averageRating">Rating</option>
              </Form.Select>
              
              <Form.Select 
                className="mt-2" 
                value={filters.sortOrder} 
                onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </Form.Select>
            </div>

            <div className="mb-3">
              <label className="form-label">Price Range</label>
              <Form.Group>
                <Form.Control
                  type="number"
                  placeholder="Min Price"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                />
              </Form.Group>
              <Form.Group className="mt-2">
                <Form.Control
                  type="number"
                  placeholder="Max Price"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                />
              </Form.Group>
            </div>

            <div className="mb-3">
              <label className="form-label">Category</label>
              <Form.Select 
                value={filters.category} 
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="fashion">Fashion</option>
                <option value="home">Home & Garden</option>
                <option value="beauty">Beauty</option>
                <option value="sports">Sports</option>
                <option value="books">Books</option>
              </Form.Select>
            </div>

            <Button 
              variant="outline-secondary" 
              onClick={() => {
                setFilters({
                  category: '',
                  minPrice: '',
                  maxPrice: '',
                  sortBy: 'id',
                  sortOrder: 'asc'
                });
                setSearchParams({});
              }}
              className="w-100"
            >
              Reset Filters
            </Button>
          </div>
        </Col>

        {/* Products Grid */}
        <Col lg={9}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Products ({totalItems})</h2>
            <div>
              <Form.Select 
                value={filters.sortBy} 
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="d-inline-block w-auto"
              >
                <option value="name">Sort: Name</option>
                <option value="price">Sort: Price</option>
                <option value="createdAt">Sort: Newest</option>
                <option value="averageRating">Sort: Rating</option>
              </Form.Select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="success" />
              <p className="mt-2">Loading products...</p>
            </div>
          ) : error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <>
              <Row>
                {products.map((product, index) => (
                  <Col md={4} sm={6} xs={12} key={product.id} className="mb-4">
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
                          <Card.Text className="text-muted small flex-grow-1">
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
                            <Button 
                              variant="nigeria" 
                              className="w-100 mt-2"
                              onClick={() => window.location.href = `/product/${product.id}`}
                            >
                              View Details
                            </Button>
                          </div>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </Col>
                ))}
              </Row>

              {products.length === 0 && !loading && (
                <div className="text-center py-5">
                  <h5>No products found</h5>
                  <p className="text-muted">Try adjusting your filters or search term</p>
                </div>
              )}

              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-5">
                  {renderPagination()}
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Products;