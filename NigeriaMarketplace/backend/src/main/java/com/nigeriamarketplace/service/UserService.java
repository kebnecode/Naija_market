package com.nigeriamarketplace.service;

import com.nigeriamarketplace.dto.UserDto;
import com.nigeriamarketplace.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface UserService {
    Optional<User> findById(Long id);
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    User save(User user);
    User update(User user);
    void deleteById(Long id);
    Page<User> findAll(Pageable pageable);
    List<User> findAll();
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    UserDto convertToDto(User user);
}