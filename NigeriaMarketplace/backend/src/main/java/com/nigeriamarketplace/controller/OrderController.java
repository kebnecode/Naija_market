package com.nigeriamarketplace.controller;

import com.nigeriamarketplace.model.*;
import com.nigeriamarketplace.model.payment.Payment;
import com.nigeriamarketplace.model.payment.PaymentMethod;
import com.nigeriamarketplace.model.payment.PaymentStatus;
import com.nigeriamarketplace.repository.*;
import com.nigeriamarketplace.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private AddressRepository addressRepository;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getUserOrders(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        
        if (authentication == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);
        
        if (user == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Order> ordersPage = orderRepository.findByUser(user, pageable);
        
        Map<String, Object> response = new HashMap<>();
        response.put("orders", ordersPage.getContent());
        response.put("currentPage", ordersPage.getNumber());
        response.put("totalItems", ordersPage.getTotalElements());
        response.put("totalPages", ordersPage.getTotalPages());
        
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> payload, Authentication authentication) {
        if (authentication == null) {
            return new ResponseEntity<>("Authentication required", HttpStatus.UNAUTHORIZED);
        }
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);
        
        if (user == null) {
            return new ResponseEntity<>("User not found", HttpStatus.UNAUTHORIZED);
        }
        
        try {
            // Extract address ID from payload
            Long addressId = Long.valueOf(payload.get("addressId").toString());
            String paymentMethodStr = payload.get("paymentMethod").toString();
            
            // Validate address belongs to user
            Address shippingAddress = addressRepository.findById(addressId).orElse(null);
            if (shippingAddress == null || !shippingAddress.getUser().getId().equals(user.getId())) {
                return new ResponseEntity<>("Invalid address", HttpStatus.BAD_REQUEST);
            }
            
            // Convert payment method string to enum
            PaymentMethod paymentMethod;
            try {
                paymentMethod = PaymentMethod.valueOf(paymentMethodStr.toUpperCase());
            } catch (IllegalArgumentException e) {
                return new ResponseEntity<>("Invalid payment method", HttpStatus.BAD_REQUEST);
            }
            
            // Get items from user's cart
            List<Cart> cartItems = cartRepository.findByUser(user);
            if (cartItems.isEmpty()) {
                return new ResponseEntity<>("Cart is empty", HttpStatus.BAD_REQUEST);
            }
            
            // Calculate total amount
            BigDecimal totalAmount = BigDecimal.ZERO;
            for (Cart cartItem : cartItems) {
                Product product = cartItem.getProduct();
                totalAmount = totalAmount.add(product.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
                
                // Check if enough stock is available
                if (product.getStockQuantity() < cartItem.getQuantity()) {
                    return new ResponseEntity<>("Insufficient stock for " + product.getName(), HttpStatus.BAD_REQUEST);
                }
            }
            
            // Create order
            Order order = new Order(user, shippingAddress, totalAmount);
            order.setPaymentMethod(paymentMethod.toString());
            
            // Create order items
            List<OrderItem> orderItems = new ArrayList<>();
            for (Cart cartItem : cartItems) {
                Product product = cartItem.getProduct();
                
                OrderItem orderItem = new OrderItem(cartItem.getQuantity(), product.getPrice(), product);
                orderItem.setOrder(order);
                orderItems.add(orderItem);
                
                // Reduce stock
                product.setStockQuantity(product.getStockQuantity() - cartItem.getQuantity());
                productRepository.save(product);
            }
            
            order.setOrderItems(orderItems);
            Order savedOrder = orderRepository.save(order);
            
            // Clear user's cart
            cartRepository.deleteByUser(user);
            
            // Create payment record
            Payment payment = new Payment(paymentMethod, totalAmount, "ORDER_" + savedOrder.getId(), savedOrder);
            payment.setPaymentStatus(PaymentStatus.PENDING);
            payment.setPaymentDate(LocalDateTime.now());
            // In a real application, we would process the actual payment here
            
            // For now, we'll just save the order
            return new ResponseEntity<>(savedOrder, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>("Error creating order: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id, Authentication authentication) {
        if (authentication == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);
        
        if (user == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }
        
        Order order = orderRepository.findById(id).orElse(null);
        if (order != null && order.getUser().getId().equals(user.getId())) {
            return new ResponseEntity<>(order, HttpStatus.OK);
        }
        
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}