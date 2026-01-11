package com.nigeriamarketplace.repository;

import com.nigeriamarketplace.model.Order;
import com.nigeriamarketplace.model.User;
import com.nigeriamarketplace.model.OrderStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    Page<Order> findByUser(User user, Pageable pageable);
    List<Order> findByUserAndOrderStatus(User user, OrderStatus orderStatus);
    Page<Order> findByOrderStatus(OrderStatus orderStatus, Pageable pageable);
    long countByOrderStatus(OrderStatus orderStatus);
}