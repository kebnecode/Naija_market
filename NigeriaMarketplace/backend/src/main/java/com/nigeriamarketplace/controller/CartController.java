package com.nigeriamarketplace.controller;

import com.nigeriamarketplace.model.Cart;
import com.nigeriamarketplace.model.Product;
import com.nigeriamarketplace.model.User;
import com.nigeriamarketplace.repository.CartRepository;
import com.nigeriamarketplace.repository.ProductRepository;
import com.nigeriamarketplace.repository.UserRepository;
import com.nigeriamarketplace.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Cart>> getCartItems(Authentication authentication) {
        if (authentication == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);
        
        if (user == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        List<Cart> cartItems = cartRepository.findByUser(user);
        return new ResponseEntity<>(cartItems, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<?> addToCart(@RequestBody Cart cart, Authentication authentication) {
        if (authentication == null) {
            return new ResponseEntity<>("Authentication required", HttpStatus.UNAUTHORIZED);
        }
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);
        
        if (user == null) {
            return new ResponseEntity<>("User not found", HttpStatus.UNAUTHORIZED);
        }
        
        // Check if product exists
        Product product = productRepository.findById(cart.getProduct().getId()).orElse(null);
        if (product == null) {
            return new ResponseEntity<>("Product not found", HttpStatus.NOT_FOUND);
        }
        
        // Check if product is in stock
        if (product.getStockQuantity() < cart.getQuantity()) {
            return new ResponseEntity<>("Insufficient stock", HttpStatus.BAD_REQUEST);
        }
        
        // Check if item already exists in cart
        Optional<Cart> existingCartItem = cartRepository.findByUserAndProduct(user, product);
        if (existingCartItem.isPresent()) {
            Cart existingCart = existingCartItem.get();
            existingCart.setQuantity(existingCart.getQuantity() + cart.getQuantity());
            cartRepository.save(existingCart);
            return new ResponseEntity<>(existingCart, HttpStatus.OK);
        } else {
            cart.setUser(user);
            cart.setProduct(product);
            Cart savedCart = cartRepository.save(cart);
            return new ResponseEntity<>(savedCart, HttpStatus.CREATED);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Cart> updateCartItem(@PathVariable Long id, @RequestBody Cart cartDetails, Authentication authentication) {
        if (authentication == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);
        
        if (user == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        Cart cart = cartRepository.findById(id).orElse(null);
        if (cart == null || !cart.getUser().getId().equals(user.getId())) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        
        // Check if product is in stock
        if (cartDetails.getQuantity() > cart.getProduct().getStockQuantity()) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        
        cart.setQuantity(cartDetails.getQuantity());
        Cart updatedCart = cartRepository.save(cart);
        return new ResponseEntity<>(updatedCart, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<HttpStatus> removeFromCart(@PathVariable Long id, Authentication authentication) {
        if (authentication == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);
        
        if (user == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        Cart cart = cartRepository.findById(id).orElse(null);
        if (cart == null || !cart.getUser().getId().equals(user.getId())) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        
        cartRepository.delete(cart);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @DeleteMapping
    public ResponseEntity<HttpStatus> clearCart(Authentication authentication) {
        if (authentication == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);
        
        if (user == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        cartRepository.deleteByUser(user);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}