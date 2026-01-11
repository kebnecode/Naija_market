package com.nigeriamarketplace.repository;

import com.nigeriamarketplace.model.Product;
import com.nigeriamarketplace.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    Page<Product> findByIsActiveTrue(Pageable pageable);
    Page<Product> findByIsActiveTrueAndNameContainingIgnoreCase(String name, Pageable pageable);
    Page<Product> findByIsActiveTrueAndCategory_Id(Long categoryId, Pageable pageable);
    List<Product> findByIsActiveTrueAndIsFeaturedTrue();
    List<Product> findBySeller(User seller);
    Page<Product> findByIsActiveTrueAndPriceBetween(BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable);
    
    @Query("SELECT p FROM Product p WHERE p.isActive = true AND " +
           "LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Product> findByIsActiveTrueAndNameContainingOrDescriptionContaining(@Param("keyword") String keyword, Pageable pageable);
}