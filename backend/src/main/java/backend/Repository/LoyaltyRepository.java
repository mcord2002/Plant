package backend.Repository;

import backend.Model.LoyaltyModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface LoyaltyRepository extends JpaRepository<LoyaltyModel, Long> {
    Optional<LoyaltyModel> findByUserId(Long userId);
}
