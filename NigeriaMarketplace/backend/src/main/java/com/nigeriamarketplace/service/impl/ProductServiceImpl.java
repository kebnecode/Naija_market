package com.nigeriamarketplace.service.impl;

import com.nigeriamarketplace.dto.ProductDto;
import com.nigeriamarketplace.model.Product;
import com.nigeriamarketplace.model.User;
import com.nigeriamarketplace.repository.ProductRepository;
import com.nigeriamarketplace.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public Optional<Product> findById(Long id) {
        return productRepository.findById(id);
    }

    @Override
    public Product save(Product product) {
        return productRepository.save(product);
    }

    @Override
    public Product update(Product product) {
        return productRepository.save(product);
    }

    @Override
    public void deleteById(Long id) {
        productRepository.deleteById(id);
    }

    @Override
    public Page<Product> findAll(Pageable pageable) {
        return productRepository.findAll(pageable);
    }

    @Override
    public Page<Product> findByIsActiveTrue(Pageable pageable) {
        return productRepository.findByIsActiveTrue(pageable);
    }

    @Override
    public Page<Product> findByIsActiveTrueAndNameContainingIgnoreCase(String name, Pageable pageable) {
        return productRepository.findByIsActiveTrueAndNameContainingIgnoreCase(name, pageable);
    }

    @Override
    public Page<Product> findByIsActiveTrueAndCategory_Id(Long categoryId, Pageable pageable) {
        return productRepository.findByIsActiveTrueAndCategory_Id(categoryId, pageable);
    }

    @Override
    public List<Product> findByIsActiveTrueAndIsFeaturedTrue() {
        return productRepository.findByIsActiveTrueAndIsFeaturedTrue();
    }

    @Override
    public List<Product> findBySeller(User seller) {
        return productRepository.findBySeller(seller);
    }

    @Override
    public Page<Product> findByIsActiveTrueAndPriceBetween(BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable) {
        return productRepository.findByIsActiveTrueAndPriceBetween(minPrice, maxPrice, pageable);
    }

    @Override
    public Page<Product> searchProducts(String keyword, Pageable pageable) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return productRepository.findByIsActiveTrue(pageable);
        }
        return productRepository.findByIsActiveTrueAndNameContainingOrDescriptionContaining(keyword, pageable);
    }

    @Override
    public ProductDto convertToDto(Product product) {
        return new ProductDto(
            product.getId(),
            product.getName(),
            product.getDescription(),
            product.getPrice(),
            product.getStockQuantity(),
            product.getImageUrls(),
            product.getAverageRating(),
            product.getTotalReviews(),
            product.getIsActive(),
            product.getIsFeatured(),
            product.getCategory().getId(),
            product.getSeller().getId()
        );
    }
}