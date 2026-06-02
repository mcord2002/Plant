package backend.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import java.time.LocalDateTime;

@Entity
public class BlogModel {
    @Id
    @GeneratedValue
    private Long id;
    private String title;
    private String content;
    private String author;
    private String category; // Watering Guide, Soil Tips, Beginner Plants, Seasonal Tips
    private String image;
    private String videoUrl;
    private LocalDateTime publishDate;
    private Integer views = 0;
    private Integer likes = 0;

    public BlogModel() {
        this.publishDate = LocalDateTime.now();
    }

    public BlogModel(Long id, String title, String content, String author, String category, 
                    String image, String videoUrl, LocalDateTime publishDate, Integer views, Integer likes) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.author = author;
        this.category = category;
        this.image = image;
        this.videoUrl = videoUrl;
        this.publishDate = publishDate;
        this.views = views;
        this.likes = likes;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public LocalDateTime getPublishDate() {
        return publishDate;
    }

    public void setPublishDate(LocalDateTime publishDate) {
        this.publishDate = publishDate;
    }

    public Integer getViews() {
        return views;
    }

    public void setViews(Integer views) {
        this.views = views;
    }

    public Integer getLikes() {
        return likes;
    }

    public void setLikes(Integer likes) {
        this.likes = likes;
    }
}
