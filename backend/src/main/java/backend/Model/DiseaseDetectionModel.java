package backend.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import java.time.LocalDateTime;

@Entity
public class DiseaseDetectionModel {
    @Id
    @GeneratedValue
    private Long id;
    private Long userId;
    private String uploadedImage;
    private String detectedDisease; // Brown Spot, Root Rot, Fungus, Pest Attack, Healthy
    private String severity; // Low, Medium, High
    private String careInstructions;
    private String suggestedProducts;
    private LocalDateTime detectionDate;

    public DiseaseDetectionModel() {
        this.detectionDate = LocalDateTime.now();
    }

    public DiseaseDetectionModel(Long id, Long userId, String uploadedImage, String detectedDisease, 
                                String severity, String careInstructions, String suggestedProducts, 
                                LocalDateTime detectionDate) {
        this.id = id;
        this.userId = userId;
        this.uploadedImage = uploadedImage;
        this.detectedDisease = detectedDisease;
        this.severity = severity;
        this.careInstructions = careInstructions;
        this.suggestedProducts = suggestedProducts;
        this.detectionDate = detectionDate;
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

    public String getUploadedImage() {
        return uploadedImage;
    }

    public void setUploadedImage(String uploadedImage) {
        this.uploadedImage = uploadedImage;
    }

    public String getDetectedDisease() {
        return detectedDisease;
    }

    public void setDetectedDisease(String detectedDisease) {
        this.detectedDisease = detectedDisease;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public String getCareInstructions() {
        return careInstructions;
    }

    public void setCareInstructions(String careInstructions) {
        this.careInstructions = careInstructions;
    }

    public String getSuggestedProducts() {
        return suggestedProducts;
    }

    public void setSuggestedProducts(String suggestedProducts) {
        this.suggestedProducts = suggestedProducts;
    }

    public LocalDateTime getDetectionDate() {
        return detectionDate;
    }

    public void setDetectionDate(LocalDateTime detectionDate) {
        this.detectionDate = detectionDate;
    }
}
