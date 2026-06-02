package backend.Repository;

import backend.Model.AdminModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AdminRepository extends JpaRepository<AdminModel, Long> {
    Optional<AdminModel> findAllByEmail(String email);
}
