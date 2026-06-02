package backend.Repository;

import backend.Model.DiseaseDetectionModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DiseaseDetectionRepository extends JpaRepository<DiseaseDetectionModel, Long> {
    List<DiseaseDetectionModel> findByUserId(Long userId);
}
