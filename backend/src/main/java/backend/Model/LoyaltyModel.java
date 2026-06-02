package backend.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import java.time.LocalDateTime;

@Entity
public class LoyaltyModel {
    @Id
    @GeneratedValue
    private Long id;
    private Long userId;
    private Integer coins = 0;
    private String tier = "Bronze"; // Bronze, Silver, Gold, Platinum
    private Integer totalPurchases = 0;
    private Double totalSpent = 0.0;
    private LocalDateTime lastPurchaseDate;
    private Integer referralCount = 0;

    public LoyaltyModel() {
    }

    public LoyaltyModel(Long id, Long userId, Integer coins, String tier, Integer totalPurchases, 
                       Double totalSpent, LocalDateTime lastPurchaseDate, Integer referralCount) {
        this.id = id;
        this.userId = userId;
        this.coins = coins;
        this.tier = tier;
        this.totalPurchases = totalPurchases;
        this.totalSpent = totalSpent;
        this.lastPurchaseDate = lastPurchaseDate;
        this.referralCount = referralCount;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Integer getCoins() {
        return coins;
    }

    public void setCoins(Integer coins) {
        this.coins = coins;
    }

    public String getTier() {
        return tier;
    }

    public void setTier(String tier) {
        this.tier = tier;
    }

    public Integer getTotalPurchases() {
        return totalPurchases;
    }

    public void setTotalPurchases(Integer totalPurchases) {
        this.totalPurchases = totalPurchases;
    }

    public Double getTotalSpent() {
        return totalSpent;
    }

    public void setTotalSpent(Double totalSpent) {
        this.totalSpent = totalSpent;
    }

    public LocalDateTime getLastPurchaseDate() {
        return lastPurchaseDate;
    }

    public void setLastPurchaseDate(LocalDateTime lastPurchaseDate) {
        this.lastPurchaseDate = lastPurchaseDate;
    }

    public Integer getReferralCount() {
        return referralCount;
    }

    public void setReferralCount(Integer referralCount) {
        this.referralCount = referralCount;
    }
}
