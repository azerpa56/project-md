package scratch.coding.repository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.TableDate;

public interface DateRepository extends JpaRepository<TableDate, Long> {

	Optional<TableDate> findByValue_Id(Long valueId);

	List<TableDate> findByValue_IdIn(Collection<Long> valueIds);
}
