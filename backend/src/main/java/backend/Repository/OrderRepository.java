package backend.Repository;

import backend.Model.OrderModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<OrderModel, Long> {
    List<OrderModel> findByUserId(Long userId);
    List<OrderModel> findBySellerId(Long sellerId);
    List<OrderModel> findByOrderStatus(String orderStatus);
}
