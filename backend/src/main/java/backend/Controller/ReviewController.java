package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.ReviewModel;
import backend.Repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/review")
public class ReviewController {
    @Autowired
    private ReviewRepository reviewRepository;

    // Add review
    @PostMapping("/add")
    public ReviewModel addReview(@RequestBody ReviewModel newReview) {
        return reviewRepository.save(newReview);
    }

    // Get all reviews
    @GetMapping("/all")
    public List<ReviewModel> getAllReviews() {
        return reviewRepository.findAll();
    }

    // Get reviews by plant
    @GetMapping("/plant/{plantId}")
    public List<ReviewModel> getReviewsByPlant(@PathVariable Long plantId) {
        return reviewRepository.findByPlantId(plantId);
    }

    // Get reviews by plant (sorted by date - latest first)
    @GetMapping("/plant/{plantId}/latest")
    public List<ReviewModel> getLatestReviews(@PathVariable Long plantId) {
        return reviewRepository.findByPlantIdOrderByReviewDateDesc(plantId);
    }

    // Get reviews by plant (sorted by rating - highest first)
    @GetMapping("/plant/{plantId}/top-rated")
    public List<ReviewModel> getTopRatedReviews(@PathVariable Long plantId) {
        return reviewRepository.findByPlantIdOrderByRatingDesc(plantId);
    }

    // Get reviews by user
    @GetMapping("/user/{userId}")
    public List<ReviewModel> getReviewsByUser(@PathVariable Long userId) {
        return reviewRepository.findByUserId(userId);
    }

    // Get review by ID
    @GetMapping("/{id}")
    public ReviewModel getReviewById(@PathVariable Long id) {
        return reviewRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("Review not found: " + id));
    }

    // Update review
    @PutMapping("/{id}")
    public ReviewModel updateReview(@RequestBody ReviewModel newReview, @PathVariable Long id) {
        return reviewRepository.findById(id)
                .map(review -> {
                    review.setRating(newReview.getRating());
                    review.setComment(newReview.getComment());
                    if (newReview.getReviewImage() != null) {
                        review.setReviewImage(newReview.getReviewImage());
                    }
                    return reviewRepository.save(review);
                }).orElseThrow(() -> new UserNotFoundException("Review not found: " + id));
    }

    // Mark review as helpful
    @PutMapping("/{id}/helpful")
    public ReviewModel markHelpful(@PathVariable Long id) {
        return reviewRepository.findById(id)
                .map(review -> {
                    review.setHelpfulCount(review.getHelpfulCount() + 1);
                    return reviewRepository.save(review);
                }).orElseThrow(() -> new UserNotFoundException("Review not found: " + id));
    }

    // Delete review
    @DeleteMapping("/{id}")
    public String deleteReview(@PathVariable Long id) {
        if (!reviewRepository.existsById(id)) {
            throw new UserNotFoundException("Review not found: " + id);
        }
        reviewRepository.deleteById(id);
        return "Review deleted";
    }
}
