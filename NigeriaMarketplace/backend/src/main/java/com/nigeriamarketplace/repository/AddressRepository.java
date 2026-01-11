package com.nigeriamarketplace.repository;

import com.nigeriamarketplace.model.Address;
import com.nigeriamarketplace.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AddressRepository extends JpaRepository<Address, Long> {
    List<Address> findByUser(User user);
    List<Address> findByUserAndIsDefaultTrue(User user);
    long countByUser(User user);
}