package backend.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Column;

@Entity
public class PlantModel {
    @Id
    @GeneratedValue
    private Long id;
    private String name;
    private String scientificName;
    private String description;
    private Double price;
    private Integer stockQuantity;
    private String category; // Indoor, Outdoor, Succulents, Herbs, Flowering
    private Long categoryId; // For foreign key reference
    private String categoryName; // For display
    private String difficultyLevel; // Easy, Medium, Hard
    private String difficulty; // Alias for difficultyLevel
    private String sunlightNeeds; // Full Sun, Partial Sun, Shade
    private String sunlightRequirement; // Alias for sunlightNeeds
    private String wateringNeeds; // Low, Medium, High
    private String wateringFrequency; // Alias for wateringNeeds
    private String careInstructions;
    
    @Lob
    @Column(length = 16777215) // MEDIUMTEXT for large base64 images
    private String image;
    
    private Long sellerId;
    private String sellerName;
    private Double averageRating = 0.0;
    private Integer totalReviews = 0;
    private String status = "PENDING"; // PENDING, APPROVED, REJECTED
    private String climate; // Tropical, Desert, Temperate, Cold

    public PlantModel() {
    }

    public PlantModel(Long id, String name, String scientificName, String description, Double price, 
                     Integer stockQuantity, String category, String difficultyLevel, String sunlightNeeds, 
                     String wateringNeeds, String careInstructions, String image, Long sellerId, 
                     String sellerName, Double averageRating, Integer totalReviews, String status, String climate) {
        this.id = id;
        this.name = name;
        this.scientificName = scientificName;
        this.description = description;
        this.price = price;
        this.stockQuantity = stockQuantity;
        this.category = category;
        this.difficultyLevel = difficultyLevel;
        this.sunlightNeeds = sunlightNeeds;
        this.wateringNeeds = wateringNeeds;
        this.careInstructions = careInstructions;
        this.image = image;
        this.sellerId = sellerId;
        this.sellerName = sellerName;
        this.averageRating = averageRating;
        this.totalReviews = totalReviews;
        this.status = status;
        this.climate = climate;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getScientificName() {
        return scientificName;
    }

    public void setScientificName(String scientificName) {
        this.scientificName = scientificName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Integer getStockQuantity() {
        return stockQuantity;
    }

    public void setStockQuantity(Integer stockQuantity) {
        this.stockQuantity = stockQuantity;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getDifficulty() {
        return difficulty != null ? difficulty : difficultyLevel;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
        this.difficultyLevel = difficulty;
    }

    public String getSunlightRequirement() {
        return sunlightRequirement != null ? sunlightRequirement : sunlightNeeds;
    }

    public void setSunlightRequirement(String sunlightRequirement) {
        this.sunlightRequirement = sunlightRequirement;
        this.sunlightNeeds = sunlightRequirement;
    }

    public String getWateringFrequency() {
        return wateringFrequency != null ? wateringFrequency : wateringNeeds;
    }

    public void setWateringFrequency(String wateringFrequency) {
        this.wateringFrequency = wateringFrequency;
        this.wateringNeeds = wateringFrequency;
    }

    public String getDifficultyLevel() {
        return difficultyLevel;
    }

    public void setDifficultyLevel(String difficultyLevel) {
        this.difficultyLevel = difficultyLevel;
    }

    public String getSunlightNeeds() {
        return sunlightNeeds;
    }

    public void setSunlightNeeds(String sunlightNeeds) {
        this.sunlightNeeds = sunlightNeeds;
    }

    public String getWateringNeeds() {
        return wateringNeeds;
    }

    public void setWateringNeeds(String wateringNeeds) {
        this.wateringNeeds = wateringNeeds;
    }

    public String getCareInstructions() {
        return careInstructions;
    }

    public void setCareInstructions(String careInstructions) {
        this.careInstructions = careInstructions;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Long getSellerId() {
        return sellerId;
    }

    public void setSellerId(Long sellerId) {
        this.sellerId = sellerId;
    }

    public String getSellerName() {
        return sellerName;
    }

    public void setSellerName(String sellerName) {
        this.sellerName = sellerName;
    }

    public Double getAverageRating() {
        return averageRating;
    }

    public void setAverageRating(Double averageRating) {
        this.averageRating = averageRating;
    }

    public Integer getTotalReviews() {
        return totalReviews;
    }

    public void setTotalReviews(Integer totalReviews) {
        this.totalReviews = totalReviews;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getClimate() {
        return climate;
    }

    public void setClimate(String climate) {
        this.climate = climate;
    }
}
