package com.nigeriamarketplace.service;

import com.nigeriamarketplace.dto.ProductDto;
import com.nigeriamarketplace.model.Product;
import com.nigeriamarketplace.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface ProductService {
    Optional<Product> findById(Long id);
    Product save(Product product);
    Product update(Product product);
    void deleteById(Long id);
    Page<Product> findAll(Pageable pageable);
    Page<Product> findByIsActiveTrue(Pageable pageable);
    Page<Product> findByIsActiveTrueAndNameContainingIgnoreCase(String name, Pageable pageable);
    Page<Product> findByIsActiveTrueAndCategory_Id(Long categoryId, Pageable pageable);
    List<Product> findByIsActiveTrueAndIsFeaturedTrue();
    List<Product> findBySeller(User seller);
    Page<Product> findByIsActiveTrueAndPriceBetween(BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable);
    Page<Product> searchProducts(String keyword, Pageable pageable);
    ProductDto convertToDto(Product product);
}