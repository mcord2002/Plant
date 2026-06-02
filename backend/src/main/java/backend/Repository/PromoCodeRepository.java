package backend.Repository;

import backend.Model.PromoCodeModel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PromoCodeRepository extends JpaRepository<PromoCodeModel, Long> {
    Optional<PromoCodeModel> findByCode(String code);
}
