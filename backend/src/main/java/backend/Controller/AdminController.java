package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.AdminModel;
import backend.Repository.AdminRepository;
import backend.Repository.UserRepository;
import backend.Repository.SellerRepository;
import backend.Repository.PlantRepository;
import backend.Repository.OrderRepository;
import backend.Repository.BlogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/admin")
public class AdminController {
    @Autowired
    private AdminRepository adminRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private SellerRepository sellerRepository;
    
    @Autowired
    private PlantRepository plantRepository;
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private BlogRepository blogRepository;

    // Admin Registration
    @PostMapping("/register")
    public AdminModel registerAdmin(@RequestBody AdminModel newAdmin) {
        return adminRepository.save(newAdmin);
    }

    // Admin Login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody AdminModel loginDetails) {
        AdminModel admin = adminRepository.findAllByEmail(loginDetails.getEmail())
                .orElseThrow(() -> new UserNotFoundException("Admin not found: " + loginDetails.getEmail()));

        if (admin.getPassword().equals(loginDetails.getPassword())) {
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Login successful");
            response.put("id", admin.getId());
            response.put("username", admin.getUsername());
            response.put("role", admin.getRole());
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Wrong Password"));
        }
    }

    // Display all admins
    @GetMapping("/all")
    public List<AdminModel> getAllAdmins() {
        return adminRepository.findAll();
    }

    // Get admin by ID
    @GetMapping("/{id}")
    public AdminModel getAdminById(@PathVariable Long id) {
        return adminRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("Admin not found: " + id));
    }

    // Update admin
    @PutMapping("/{id}")
    public AdminModel updateAdmin(@RequestBody AdminModel newAdmin, @PathVariable Long id) {
        return adminRepository.findById(id)
                .map(admin -> {
                    admin.setUsername(newAdmin.getUsername());
                    admin.setEmail(newAdmin.getEmail());
                    admin.setPassword(newAdmin.getPassword());
                    return adminRepository.save(admin);
                }).orElseThrow(() -> new UserNotFoundException("Admin not found: " + id));
    }

    // Delete admin
    @DeleteMapping("/{id}")
    public String deleteAdmin(@PathVariable Long id) {
        if (!adminRepository.existsById(id)) {
            throw new UserNotFoundException("Admin not found: " + id);
        }
        adminRepository.deleteById(id);
        return "Admin with id " + id + " has been deleted";
    }

    // Site Analytics Dashboard
    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> getAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        
        // User Statistics
        long totalUsers = userRepository.count();
        analytics.put("totalUsers", totalUsers);
        
        // Seller Statistics
        long totalSellers = sellerRepository.count();
        long pendingSellers = sellerRepository.findByStatus("PENDING").size();
        long approvedSellers = sellerRepository.findByStatus("APPROVED").size();
        analytics.put("totalSellers", totalSellers);
        analytics.put("pendingSellers", pendingSellers);
        analytics.put("approvedSellers", approvedSellers);
        
        // Plant Statistics
        long totalPlants = plantRepository.count();
        long pendingPlants = plantRepository.findByStatus("PENDING").size();
        long approvedPlants = plantRepository.findByStatus("APPROVED").size();
        analytics.put("totalPlants", totalPlants);
        analytics.put("pendingPlants", pendingPlants);
        analytics.put("approvedPlants", approvedPlants);
        
        // Order Statistics
        long totalOrders = orderRepository.count();
        long pendingOrders = orderRepository.findByOrderStatus("Order Received").size();
        long deliveredOrders = orderRepository.findByOrderStatus("Delivered").size();
        analytics.put("totalOrders", totalOrders);
        analytics.put("pendingOrders", pendingOrders);
        analytics.put("deliveredOrders", deliveredOrders);
        
        // Revenue Calculation
        Double totalRevenue = orderRepository.findAll().stream()
            .mapToDouble(order -> order.getFinalAmount() != null ? order.getFinalAmount() : 0.0)
            .sum();
        analytics.put("totalRevenue", totalRevenue);
        
        // Blog Statistics
        long totalBlogs = blogRepository.count();
        analytics.put("totalBlogs", totalBlogs);
        
        // Recent Activity
        analytics.put("recentOrders", orderRepository.findAll().stream()
            .sorted((o1, o2) -> o2.getOrderDate().compareTo(o1.getOrderDate()))
            .limit(5)
            .toList());
        
        return ResponseEntity.ok(analytics);
    }

    // Get platform growth metrics
    @GetMapping("/metrics/growth")
    public ResponseEntity<Map<String, Object>> getGrowthMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        // Calculate growth percentages (mock data - in production use actual date-based queries)
        metrics.put("userGrowth", "+15%");
        metrics.put("sellerGrowth", "+22%");
        metrics.put("orderGrowth", "+35%");
        metrics.put("revenueGrowth", "+42%");
        
        return ResponseEntity.ok(metrics);
    }
}

