package backend.Repository;

import backend.Model.DeliveryAgentModel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DeliveryAgentRepository extends JpaRepository<DeliveryAgentModel, Long> {
    List<DeliveryAgentModel> findByStatus(String status);
}
