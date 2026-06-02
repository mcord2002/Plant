package backend.Repository;

import backend.Model.PlantModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PlantRepository extends JpaRepository<PlantModel, Long> {
    List<PlantModel> findByCategory(String category);
    List<PlantModel> findBySellerId(Long sellerId);
    List<PlantModel> findByStatus(String status);
    List<PlantModel> findByDifficultyLevel(String difficultyLevel);
    List<PlantModel> findByClimate(String climate);
    List<PlantModel> findByNameContainingIgnoreCase(String name);
}
