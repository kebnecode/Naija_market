package com.nigeriamarketplace.repository;

import com.nigeriamarketplace.model.Review;
import com.nigeriamarketplace.model.Product;
import com.nigeriamarketplace.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByProduct(Product product);
    Page<Review> findByProduct(Product product, Pageable pageable);
    Optional<Review> findByUserAndProduct(User user, Product product);
    double findAverageRatingByProduct(Product product);
    long countByProduct(Product product);
}