/*package com.cinema.backend.controllers;

import com.cinema.backend.models.Order;
import com.cinema.backend.repositories.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController

public class OrderController {
    

    @Autowired
    private OrderRepository orderRepository;

    @PostMapping("/api/v1/order")
    Order newOrder(@RequestBody Order newOrder) {
        return orderRepository.save(newOrder);
    }

    @GetMapping("/api/v1/order/{userId}")
    Optional<Order> getLastOrderByUserId(@PathVariable Long userId) {
        return orderRepository.findFirstByCustomerIdOrderByCreatedAtDesc(userId);
    }
}*/

package com.cinema.backend.controllers;

import com.cinema.backend.models.Order;
import com.cinema.backend.repositories.OrderRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/v1") // puts all routes under /api/v1
public class OrderController {

    private final OrderRepository orderRepository;

    // Constructor injection (cleanest)
    public OrderController(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    // POST /api/v1/order  -> create and return the saved order (must include id)
    @PostMapping("/order")
    public Order newOrder(@RequestBody Order newOrder) {
        return orderRepository.save(newOrder);
    }

    // GET /api/v1/orders/{id} -> return a single order by order id (for confirmation page)
    @GetMapping("/orders/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return orderRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // (Already had) GET /api/v1/order/{userId} -> last order by this user (optional feature)
    @GetMapping("/order/{userId}")
    public ResponseEntity<Order> getLastOrderByUserId(@PathVariable Long userId) {
        Optional<Order> last = orderRepository.findFirstByCustomerIdOrderByCreatedAtDesc(userId);
        return last.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // (Optional) GET /api/v1/orders -> list all (handy while testing)
    @GetMapping("/orders")
    public ResponseEntity<?> listAll() {
        return ResponseEntity.ok(orderRepository.findAll());
    }
}

