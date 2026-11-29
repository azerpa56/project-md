package scratch.coding.repository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.TableBoolean;

public interface BooleanRepository extends JpaRepository<TableBoolean, Long> {

	Optional<TableBoolean> findByValue_Id(Long valueId);

	List<TableBoolean> findByValue_IdIn(Collection<Long> valueIds);
}
