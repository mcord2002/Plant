package backend.Repository;

import backend.Model.SellerModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SellerRepository extends JpaRepository<SellerModel, Long> {
    Optional<SellerModel> findAllByEmail(String email);
    List<SellerModel> findByStatus(String status);
}
