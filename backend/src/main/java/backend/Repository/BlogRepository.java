package backend.Repository;

import backend.Model.BlogModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BlogRepository extends JpaRepository<BlogModel, Long> {
    List<BlogModel> findByCategory(String category);
    List<BlogModel> findByOrderByPublishDateDesc();
}
