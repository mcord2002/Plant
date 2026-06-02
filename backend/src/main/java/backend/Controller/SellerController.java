package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.SellerModel;
import backend.Repository.SellerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/seller")
public class SellerController {
    @Autowired
    private SellerRepository sellerRepository;

    // Seller Registration
    @PostMapping("/register")
    public SellerModel registerSeller(@RequestBody SellerModel newSeller) {
        return sellerRepository.save(newSeller);
    }

    // Seller Login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody SellerModel loginDetails) {
        SellerModel seller = sellerRepository.findAllByEmail(loginDetails.getEmail())
                .orElseThrow(() -> new UserNotFoundException("Seller not found: " + loginDetails.getEmail()));

        if (seller.getPassword().equals(loginDetails.getPassword())) {
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Login successful");
            response.put("id", seller.getId());
            response.put("name", seller.getName());
            response.put("shopName", seller.getShopName());
            response.put("status", seller.getStatus());
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Wrong Password"));
        }
    }

    // Display all sellers
    @GetMapping("/all")
    public List<SellerModel> getAllSellers() {
        return sellerRepository.findAll();
    }

    // Get sellers by status
    @GetMapping("/status/{status}")
    public List<SellerModel> getSellersByStatus(@PathVariable String status) {
        return sellerRepository.findByStatus(status);
    }

    // Get seller by ID
    @GetMapping("/{id}")
    public SellerModel getSellerById(@PathVariable Long id) {
        return sellerRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("Seller not found: " + id));
    }

    // Update seller
    @PutMapping("/{id}")
    public SellerModel updateSeller(@RequestBody SellerModel newSeller, @PathVariable Long id) {
        return sellerRepository.findById(id)
                .map(seller -> {
                    seller.setName(newSeller.getName());
                    seller.setEmail(newSeller.getEmail());
                    seller.setPassword(newSeller.getPassword());
                    seller.setShopName(newSeller.getShopName());
                    seller.setPhone(newSeller.getPhone());
                    seller.setAddress(newSeller.getAddress());
                    if (newSeller.getStatus() != null) {
                        seller.setStatus(newSeller.getStatus());
                    }
                    return sellerRepository.save(seller);
                }).orElseThrow(() -> new UserNotFoundException("Seller not found: " + id));
    }

    // Update seller status (Approve/Reject by Admin)
    @PutMapping("/{id}/status")
    public SellerModel updateSellerStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        return sellerRepository.findById(id)
                .map(seller -> {
                    seller.setStatus(statusUpdate.get("status"));
                    return sellerRepository.save(seller);
                }).orElseThrow(() -> new UserNotFoundException("Seller not found: " + id));
    }

    // Update seller revenue
    @PutMapping("/{id}/revenue")
    public SellerModel updateRevenue(@PathVariable Long id, @RequestBody Map<String, Double> revenueUpdate) {
        return sellerRepository.findById(id)
                .map(seller -> {
                    seller.setRevenue(seller.getRevenue() + revenueUpdate.get("amount"));
                    return sellerRepository.save(seller);
                }).orElseThrow(() -> new UserNotFoundException("Seller not found: " + id));
    }

    // Delete seller
    @DeleteMapping("/{id}")
    public String deleteSeller(@PathVariable Long id) {
        if (!sellerRepository.existsById(id)) {
            throw new UserNotFoundException("Seller not found: " + id);
        }
        sellerRepository.deleteById(id);
        return "Seller with id " + id + " has been deleted";
    }

    // Seller Analytics Dashboard
    @GetMapping("/{sellerId}/analytics")
    public ResponseEntity<Map<String, Object>> getSellerAnalytics(@PathVariable Long sellerId) {
        Map<String, Object> analytics = new HashMap<>();
        
        SellerModel seller = sellerRepository.findById(sellerId)
                .orElseThrow(() -> new UserNotFoundException("Seller not found: " + sellerId));
        
        analytics.put("sellerInfo", seller);
        
        return ResponseEntity.ok(analytics);
    }
}
