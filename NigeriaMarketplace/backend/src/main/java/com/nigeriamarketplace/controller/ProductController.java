package com.nigeriamarketplace.controller;

import com.nigeriamarketplace.dto.ProductDto;
import com.nigeriamarketplace.model.Product;
import com.nigeriamarketplace.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<ProductDto> productDtos = productService.findByIsActiveTrue(pageable)
            .map(productService::convertToDto);
        
        Map<String, Object> response = new HashMap<>();
        response.put("products", productDtos.getContent());
        response.put("currentPage", productDtos.getNumber());
        response.put("totalItems", productDtos.getTotalElements());
        response.put("totalPages", productDtos.getTotalPages());
        
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getProductById(@PathVariable Long id) {
        Product product = productService.findById(id).orElse(null);
        if (product != null && product.getIsActive()) {
            return new ResponseEntity<>(productService.convertToDto(product), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchProducts(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<ProductDto> productDtos = productService.searchProducts(q, pageable)
            .map(productService::convertToDto);
        
        Map<String, Object> response = new HashMap<>();
        response.put("products", productDtos.getContent());
        response.put("currentPage", productDtos.getNumber());
        response.put("totalItems", productDtos.getTotalElements());
        response.put("totalPages", productDtos.getTotalPages());
        response.put("query", q);
        
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/featured")
    public ResponseEntity<java.util.List<ProductDto>> getFeaturedProducts() {
        java.util.List<Product> products = productService.findByIsActiveTrueAndIsFeaturedTrue();
        java.util.List<ProductDto> productDtos = products.stream()
            .map(productService::convertToDto)
            .toList();
        return new ResponseEntity<>(productDtos, HttpStatus.OK);
    }
}