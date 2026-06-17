package com.stylesync.controller;

import com.stylesync.model.Service;
import com.stylesync.service.CatalogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class ServiceController {
    @Autowired
    private CatalogService catalogService;

    @GetMapping
    public List<Service> getAllServices() {
        return catalogService.getAllServices();
    }

    @GetMapping("/{id}")
    public Service getServiceById(@PathVariable Long id) {
        return catalogService.getServiceById(id);
    }

    @PostMapping
    public Service createService(@RequestBody Service service) {
        return catalogService.createService(service);
    }

    @PutMapping("/{id}")
    public Service updateService(@PathVariable Long id, @RequestBody Service service) {
        return catalogService.updateService(id, service);
    }

    @DeleteMapping("/{id}")
    public void deleteService(@PathVariable Long id) {
        catalogService.deleteService(id);
    }
}
