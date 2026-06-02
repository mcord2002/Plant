package backend.Repository;

import backend.Model.ReviewModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<ReviewModel, Long> {
    List<ReviewModel> findByPlantId(Long plantId);
    List<ReviewModel> findByUserId(Long userId);
    List<ReviewModel> findByPlantIdOrderByReviewDateDesc(Long plantId);
    List<ReviewModel> findByPlantIdOrderByRatingDesc(Long plantId);
}
