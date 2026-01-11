package com.nigeriamarketplace.config;

import com.nigeriamarketplace.model.Category;
import com.nigeriamarketplace.model.Product;
import com.nigeriamarketplace.model.User;
import com.nigeriamarketplace.model.UserRole;
import com.nigeriamarketplace.repository.CategoryRepository;
import com.nigeriamarketplace.repository.ProductRepository;
import com.nigeriamarketplace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize users if they don't exist
        initializeUsers();
        
        // Only initialize data if categories table is empty
        if (categoryRepository.count() == 0) {
            initializeCategories();
        }

        // Only initialize products if products table is empty
        if (productRepository.count() == 0) {
            initializeProducts();
        }
    }

    private void initializeCategories() {
        // Create default categories
        Category electronics = new Category("Electronics", "Electronic devices and accessories");
        electronics.setImageUrl("https://via.placeholder.com/300x200?text=Electronics");

        Category fashion = new Category("Fashion", "Clothing and accessories");
        fashion.setImageUrl("https://via.placeholder.com/300x200?text=Fashion");

        Category home = new Category("Home & Garden", "Home appliances and garden supplies");
        home.setImageUrl("https://via.placeholder.com/300x200?text=Home+Garden");

        Category beauty = new Category("Beauty", "Beauty and personal care products");
        beauty.setImageUrl("https://via.placeholder.com/300x200?text=Beauty");

        Category books = new Category("Books", "Books and educational materials");
        books.setImageUrl("https://via.placeholder.com/300x200?text=Books");

        Category sports = new Category("Sports", "Sports and fitness equipment");
        sports.setImageUrl("https://via.placeholder.com/300x200?text=Sports");

        Category phones = new Category("Phones & Tablets", "Mobile phones and tablets");
        phones.setImageUrl("https://via.placeholder.com/300x200?text=Phones+Tablets");

        Category computers = new Category("Computers", "Laptops, desktops and accessories");
        computers.setImageUrl("https://via.placeholder.com/300x200?text=Computers");

        categoryRepository.saveAll(Arrays.asList(electronics, fashion, home, beauty, books, sports, phones, computers));
        System.out.println("Categories initialized successfully!");
    }

    private void initializeProducts() {
        // Find existing categories and users
        List<Category> categories = categoryRepository.findAll();
        List<User> users = userRepository.findAll();

        if (categories.isEmpty() || users.isEmpty()) {
            System.out.println("Categories or users not found. Skipping product initialization.");
            return;
        }

        // Create sample products with placeholder images
        Product[] products = {
            createProduct("Smartphone X Pro", 
                "Latest smartphone with advanced features, high-resolution camera, and long battery life.", 
                new BigDecimal("120000"), 50, 
                "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(6), users.get(0)),
                
            createProduct("Wireless Bluetooth Headphones", 
                "High-quality wireless headphones with noise cancellation and long battery life.", 
                new BigDecimal("25000"), 100, 
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(0), users.get(0)),
                
            createProduct("Men's Designer T-Shirt", 
                "Premium cotton t-shirt with modern design, comfortable and stylish.", 
                new BigDecimal("8000"), 75, 
                "https://images.unsplash.com/photo-1521572163474-6864f9cf12ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(1), users.get(0)),
                
            createProduct("Women's Handbag", 
                "Elegant handbag with multiple compartments, perfect for daily use.", 
                new BigDecimal("15000"), 40, 
                "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(1), users.get(0)),
                
            createProduct("Laptop Computer", 
                "High-performance laptop for work and entertainment, with fast processor and large storage.", 
                new BigDecimal("350000"), 25, 
                "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(7), users.get(0)),
                
            createProduct("Smart Watch Series 5", 
                "Advanced smartwatch with health monitoring, GPS, and water resistance.", 
                new BigDecimal("80000"), 30, 
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(0), users.get(0)),
                
            createProduct("Coffee Maker", 
                "Automatic coffee maker with timer and multiple brewing options.", 
                new BigDecimal("35000"), 60, 
                "https://images.unsplash.com/photo-1505885903968-6a8b8fa4e8cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(2), users.get(0)),
                
            createProduct("Running Shoes", 
                "Comfortable running shoes with cushioned sole and breathable material.", 
                new BigDecimal("18000"), 80, 
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(5), users.get(0)),
                
            createProduct("Novel: The Nigerian Story", 
                "Best-selling novel about contemporary Nigerian life and culture.", 
                new BigDecimal("5000"), 120, 
                "https://images.unsplash.com/photo-1632494459534-a947bc12e648?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(4), users.get(0)),
                
            createProduct("Fitness Dumbbell Set", 
                "Adjustable dumbbell set for home workouts, includes multiple weight options.", 
                new BigDecimal("45000"), 35, 
                "https://images.unsplash.com/photo-1534328784466-4e81034d74fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(5), users.get(0)),
                
            createProduct("Tablet Pro", 
                "High-resolution tablet with stylus support, perfect for work and entertainment.", 
                new BigDecimal("180000"), 45, 
                "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(6), users.get(0)),
                
            createProduct("Women's Perfume", 
                "Premium fragrance with long-lasting scent, suitable for all occasions.", 
                new BigDecimal("12000"), 90, 
                "https://images.unsplash.com/photo-1594489573454-43347a7b5e8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(3), users.get(0)),
                
            createProduct("Gaming Console", 
                "Next-generation gaming console with 4K support and exclusive games.", 
                new BigDecimal("220000"), 20, 
                "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(0), users.get(0)),
                
            createProduct("Sofa Set", 
                "Comfortable 3-seater sofa set for living room, with durable fabric.", 
                new BigDecimal("150000"), 15, 
                "https://images.unsplash.com/photo-1540574163026-643ea20ade25?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(2), users.get(0)),
                
            createProduct("Men's Formal Shoes", 
                "Elegant leather shoes for formal occasions, comfortable and durable.", 
                new BigDecimal("25000"), 70, 
                "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(1), users.get(0)),
                
            createProduct("Wireless Router", 
                "High-speed wireless router with wide coverage and multiple device support.", 
                new BigDecimal("30000"), 55, 
                "https://images.unsplash.com/photo-1516321318423-f06f85e504d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(0), users.get(0)),
                
            createProduct("Yoga Mat", 
                "Non-slip yoga mat with carrying strap, perfect for home workouts.", 
                new BigDecimal("8000"), 100, 
                "https://images.unsplash.com/photo-1588118588448-6c3ccf7df1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(5), users.get(0)),
                
            createProduct("Digital Camera", 
                "High-resolution digital camera with multiple lenses and features.", 
                new BigDecimal("280000"), 25, 
                "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(0), users.get(0)),
                
            createProduct("Kitchen Blender", 
                "Powerful blender for smoothies, soups, and more, with multiple speed settings.", 
                new BigDecimal("15000"), 85, 
                "https://images.unsplash.com/photo-1585123334904-845d60e97b29?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(2), users.get(0)),
                
            createProduct("Men's Wristwatch", 
                "Stylish wristwatch with leather strap, water-resistant and precise.", 
                new BigDecimal("35000"), 60, 
                "https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
                categories.get(0), users.get(0))
        };

        productRepository.saveAll(Arrays.asList(products));
        System.out.println("Sample products initialized successfully!");
    }

    private Product createProduct(String name, String description, BigDecimal price, 
                                 Integer stockQuantity, String imageUrl, Category category, User seller) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setPrice(price);
        product.setStockQuantity(stockQuantity);
        product.setImageUrls(imageUrl);
        product.setCategory(category);
        product.setSeller(seller);
        product.setIsActive(true);
        product.setIsFeatured(true);
        product.setAverageRating(4.5);
        product.setTotalReviews(10);
        
        return product;
    }
    
    private void initializeUsers() {
        if (userRepository.count() == 0) {
            // Create admin user
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@nigeriamarketplace.com");
            admin.setFullName("Admin User");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setPhoneNumber("+2348000000001");
            admin.setRole(UserRole.ADMIN);
            admin.setIsActive(true);
            admin.setIsVerified(true);
            userRepository.save(admin);
            
            // Create regular user
            User user = new User();
            user.setUsername("johndoe");
            user.setEmail("john@nigeriamarketplace.com");
            user.setFullName("John Doe");
            user.setPassword(passwordEncoder.encode("password123"));
            user.setPhoneNumber("+2348000000002");
            user.setRole(UserRole.CUSTOMER);
            user.setIsActive(true);
            user.setIsVerified(true);
            userRepository.save(user);
            
            System.out.println("Users initialized successfully!");
        }
    }
}