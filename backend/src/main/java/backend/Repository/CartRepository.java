package backend.Repository;

import backend.Model.CartModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<CartModel, Long> {
    List<CartModel> findByUserId(Long userId);
    Optional<CartModel> findByUserIdAndPlantId(Long userId, Long plantId);
    void deleteByUserId(Long userId);
}
