package backend.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import java.time.LocalDateTime;

@Entity
public class ReviewModel {
    @Id
    @GeneratedValue
    private Long id;
    private Long plantId;
    private Long userId;
    private String userName;
    private Integer rating; // 1-5
    private String comment;
    private String reviewImage;
    private Boolean verifiedBuyer = false;
    private LocalDateTime reviewDate;
    private Integer helpfulCount = 0;

    public ReviewModel() {
        this.reviewDate = LocalDateTime.now();
    }

    public ReviewModel(Long id, Long plantId, Long userId, String userName, Integer rating, 
                      String comment, String reviewImage, Boolean verifiedBuyer, 
                      LocalDateTime reviewDate, Integer helpfulCount) {
        this.id = id;
        this.plantId = plantId;
        this.userId = userId;
        this.userName = userName;
        this.rating = rating;
        this.comment = comment;
        this.reviewImage = reviewImage;
        this.verifiedBuyer = verifiedBuyer;
        this.reviewDate = reviewDate;
        this.helpfulCount = helpfulCount;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getPlantId() {
        return plantId;
    }

    public void setPlantId(Long plantId) {
        this.plantId = plantId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public String getReviewImage() {
        return reviewImage;
    }

    public void setReviewImage(String reviewImage) {
        this.reviewImage = reviewImage;
    }

    public Boolean getVerifiedBuyer() {
        return verifiedBuyer;
    }

    public void setVerifiedBuyer(Boolean verifiedBuyer) {
        this.verifiedBuyer = verifiedBuyer;
    }

    public LocalDateTime getReviewDate() {
        return reviewDate;
    }

    public void setReviewDate(LocalDateTime reviewDate) {
        this.reviewDate = reviewDate;
    }

    public Integer getHelpfulCount() {
        return helpfulCount;
    }

    public void setHelpfulCount(Integer helpfulCount) {
        this.helpfulCount = helpfulCount;
    }
}
