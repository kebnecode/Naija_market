package com.nigeriamarketplace.repository;

import com.nigeriamarketplace.model.Cart;
import com.nigeriamarketplace.model.User;
import com.nigeriamarketplace.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUserAndProduct(User user, Product product);
    List<Cart> findByUser(User user);
    void deleteByUserAndProduct(User user, Product product);
    void deleteByUser(User user);
}