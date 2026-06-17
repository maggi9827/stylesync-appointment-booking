package com.stylesync.model;

import jakarta.persistence.*;
import java.util.Set;

@Entity
@Table(name = "staff")
public class Staff {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String role;
    
    @Column(length = 1000)
    private String bio;

    @ElementCollection
    @CollectionTable(name = "staff_services", joinColumns = @JoinColumn(name = "staff_id"))
    @Column(name = "service_id")
    private Set<Long> serviceIds;

    public Staff() {}

    public Staff(String name, String role, String bio, Set<Long> serviceIds) {
        this.name = name;
        this.role = role;
        this.bio = bio;
        this.serviceIds = serviceIds;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public Set<Long> getServiceIds() { return serviceIds; }
    public void setServiceIds(Set<Long> serviceIds) { this.serviceIds = serviceIds; }
}
