package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.LoyaltyModel;
import backend.Repository.LoyaltyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/loyalty")
public class LoyaltyController {
    @Autowired
    private LoyaltyRepository loyaltyRepository;

    // Create loyalty account
    @PostMapping("/create")
    public LoyaltyModel createLoyaltyAccount(@RequestBody LoyaltyModel newLoyalty) {
        return loyaltyRepository.save(newLoyalty);
    }

    // Get loyalty by user
    @GetMapping("/user/{userId}")
    public LoyaltyModel getLoyaltyByUser(@PathVariable Long userId) {
        return loyaltyRepository.findByUserId(userId)
                .orElseThrow(() -> new UserNotFoundException("Loyalty account not found for user: " + userId));
    }

    // Get all loyalty accounts
    @GetMapping("/all")
    public List<LoyaltyModel> getAllLoyalty() {
        return loyaltyRepository.findAll();
    }

    // Add coins after purchase
    @PutMapping("/user/{userId}/add-coins")
    public LoyaltyModel addCoins(@PathVariable Long userId, @RequestBody Map<String, Object> request) {
        return loyaltyRepository.findByUserId(userId)
                .map(loyalty -> {
                    Integer coinsToAdd = (Integer) request.get("coins");
                    Double amountSpent = (Double) request.get("amount");
                    
                    loyalty.setCoins(loyalty.getCoins() + coinsToAdd);
                    loyalty.setTotalPurchases(loyalty.getTotalPurchases() + 1);
                    loyalty.setTotalSpent(loyalty.getTotalSpent() + amountSpent);
                    loyalty.setLastPurchaseDate(LocalDateTime.now());
                    
                    // Update tier based on total spent
                    if (loyalty.getTotalSpent() >= 1000) {
                        loyalty.setTier("Platinum");
                    } else if (loyalty.getTotalSpent() >= 500) {
                        loyalty.setTier("Gold");
                    } else if (loyalty.getTotalSpent() >= 200) {
                        loyalty.setTier("Silver");
                    } else {
                        loyalty.setTier("Bronze");
                    }
                    
                    return loyaltyRepository.save(loyalty);
                }).orElseThrow(() -> new UserNotFoundException("Loyalty account not found: " + userId));
    }

    // Redeem coins
    @PutMapping("/user/{userId}/redeem")
    public LoyaltyModel redeemCoins(@PathVariable Long userId, @RequestBody Map<String, Integer> request) {
        return loyaltyRepository.findByUserId(userId)
                .map(loyalty -> {
                    Integer coinsToRedeem = request.get("coins");
                    if (loyalty.getCoins() >= coinsToRedeem) {
                        loyalty.setCoins(loyalty.getCoins() - coinsToRedeem);
                        return loyaltyRepository.save(loyalty);
                    } else {
                        throw new RuntimeException("Insufficient coins");
                    }
                }).orElseThrow(() -> new UserNotFoundException("Loyalty account not found: " + userId));
    }

    // Add referral
    @PutMapping("/user/{userId}/referral")
    public LoyaltyModel addReferral(@PathVariable Long userId) {
        return loyaltyRepository.findByUserId(userId)
                .map(loyalty -> {
                    loyalty.setReferralCount(loyalty.getReferralCount() + 1);
                    loyalty.setCoins(loyalty.getCoins() + 50); // Bonus coins for referral
                    return loyaltyRepository.save(loyalty);
                }).orElseThrow(() -> new UserNotFoundException("Loyalty account not found: " + userId));
    }

    // Calculate discount from coins
    @PostMapping("/calculate-discount")
    public Map<String, Double> calculateDiscount(@RequestBody Map<String, Integer> request) {
        Integer coins = request.get("coins");
        Double discount = coins * 0.1; // 1 coin = $0.10 discount
        return Map.of("discount", discount);
    }
}
