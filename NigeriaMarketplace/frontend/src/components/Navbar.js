import React, { useState, useEffect } from 'react';
import { Navbar, Nav, NavDropdown, Container, Badge, Form, FormControl, Button } from 'react-bootstrap';
import { FiShoppingCart, FiUser, FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { useNavigate, Link } from 'react-router-dom';
import ApiService from '../services/ApiService';

const NavbarComponent = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      // Fetch user details
      fetchUserDetails(token);
    }

    // Fetch cart items
    fetchCartItems();
  }, []);

  const fetchUserDetails = async (token) => {
    try {
      const response = await ApiService.getProfile();
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user details:', error);
      // If token is invalid, remove it
      localStorage.removeItem('token');
      setIsLoggedIn(false);
    }
  };

  const fetchCartItems = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const response = await ApiService.getCart();
        setCartItems(response.data);
      }
    } catch (error) {
      console.error('Error fetching cart items:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Link to="/" className="navbar-brand d-flex align-items-center text-decoration-none">
          <span className="nigeria-flag-green fw-bold fs-3 me-1">N</span>
          <span className="fw-bold text-dark">Nigeria Marketplace</span>
        </Link>

        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          onClick={() => setShowMobileMenu(!showMobileMenu)}
        >
          {showMobileMenu ? <FiX /> : <FiMenu />}
        </Navbar.Toggle>

        <Navbar.Collapse id="basic-navbar-nav" className={showMobileMenu ? 'show' : ''}>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/products">Products</Nav.Link>
            <NavDropdown title="Categories" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to="/products?category=electronics">Electronics</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products?category=fashion">Fashion</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products?category=home">Home & Garden</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/products?category=beauty">Beauty</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/products">All Categories</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>

          <Form className="d-flex me-3 my-2 my-lg-0" onSubmit={handleSearch}>
            <FormControl
              type="search"
              placeholder="Search products..."
              className="me-2"
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline-success" type="submit">
              Search
            </Button>
          </Form>

          <Nav>
            <Nav.Link as={Link} to="/cart" className="position-relative">
                <FiShoppingCart size={20} />
                {cartItems.length > 0 && (
                  <Badge bg="danger" pill className="position-absolute" style={{ top: '-5px', right: '-5px' }}>
                    {cartItems.reduce((total, item) => total + item.quantity, 0)}
                  </Badge>
                )}
            </Nav.Link>

            {isLoggedIn ? (
              <NavDropdown 
                title={
                  <span>
                    <FiUser className="me-1" /> {user?.fullName || user?.username || 'Account'} <FiChevronDown className="ms-1" />
                  </span>
                } 
                id="basic-nav-dropdown"
              >
                <NavDropdown.Item as={Link} to="/profile">My Profile</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/orders">My Orders</NavDropdown.Item>
                <NavDropdown.Divider />
{user?.roles?.includes('ROLE_ADMIN') && (
                  <NavDropdown.Item as={Link} to="/admin/dashboard">Admin Panel</NavDropdown.Item>
                )}
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;