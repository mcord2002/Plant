package backend.Controller;

import backend.Model.PromoCodeModel;
import backend.Repository.PromoCodeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/promo")
public class PromoCodeController {
    @Autowired
    private PromoCodeRepository promoCodeRepository;

    // Create promo code
    @PostMapping("/create")
    public PromoCodeModel createPromoCode(@RequestBody PromoCodeModel promoCode) {
        return promoCodeRepository.save(promoCode);
    }

    // Get all promo codes
    @GetMapping("/all")
    public List<PromoCodeModel> getAllPromoCodes() {
        return promoCodeRepository.findAll();
    }

    // Validate and apply promo code
    @PostMapping("/validate")
    public Map<String,? extends Serializable> validatePromoCode(@RequestBody Map<String, Object> request) {
        String code = (String) request.get("code");
        Double orderAmount = Double.parseDouble(request.get("orderAmount").toString());

        return promoCodeRepository.findByCode(code)
            .map(promo -> {
                LocalDateTime now = LocalDateTime.now();
                
                // Check if promo is active
                if (!promo.getIsActive()) {
                    return Map.of("valid", false, "message", "This promo code is no longer active");
                }
                
                // Check date validity
                if (promo.getValidFrom() != null && now.isBefore(promo.getValidFrom())) {
                    return Map.of("valid", false, "message", "This promo code is not yet valid");
                }
                if (promo.getValidUntil() != null && now.isAfter(promo.getValidUntil())) {
                    return Map.of("valid", false, "message", "This promo code has expired");
                }
                
                // Check minimum order amount
                if (promo.getMinOrderAmount() != null && orderAmount < promo.getMinOrderAmount()) {
                    return Map.of("valid", false, "message", 
                        "Minimum order amount is $" + promo.getMinOrderAmount());
                }
                
                // Check usage limit
                if (promo.getUsageLimit() != null && promo.getUsedCount() >= promo.getUsageLimit()) {
                    return Map.of("valid", false, "message", "This promo code has reached its usage limit");
                }
                
                // Calculate discount
                Double discount = 0.0;
                if (promo.getDiscountPercentage() != null && promo.getDiscountPercentage() > 0) {
                    discount = orderAmount * (promo.getDiscountPercentage() / 100);
                } else if (promo.getDiscountAmount() != null) {
                    discount = promo.getDiscountAmount();
                }
                
                // Increment usage count
                promo.setUsedCount(promo.getUsedCount() + 1);
                promoCodeRepository.save(promo);
                
                return Map.of(
                    "valid", true,
                    "discount", discount,
                    "message", "Promo code applied successfully!",
                    "description", promo.getDescription()
                );
            })
            .orElse(Map.of("valid", false, "message", "Invalid promo code"));
    }

    // Update promo code
    @PutMapping("/{id}")
    public PromoCodeModel updatePromoCode(@PathVariable Long id, @RequestBody PromoCodeModel promoCodeDetails) {
        return promoCodeRepository.findById(id)
            .map(promo -> {
                promo.setCode(promoCodeDetails.getCode());
                promo.setDescription(promoCodeDetails.getDescription());
                promo.setDiscountPercentage(promoCodeDetails.getDiscountPercentage());
                promo.setDiscountAmount(promoCodeDetails.getDiscountAmount());
                promo.setMinOrderAmount(promoCodeDetails.getMinOrderAmount());
                promo.setValidFrom(promoCodeDetails.getValidFrom());
                promo.setValidUntil(promoCodeDetails.getValidUntil());
                promo.setIsActive(promoCodeDetails.getIsActive());
                promo.setUsageLimit(promoCodeDetails.getUsageLimit());
                return promoCodeRepository.save(promo);
            })
            .orElseThrow(() -> new RuntimeException("Promo code not found"));
    }

    // Delete promo code
    @DeleteMapping("/{id}")
    public String deletePromoCode(@PathVariable Long id) {
        promoCodeRepository.deleteById(id);
        return "Promo code deleted successfully";
    }
}
