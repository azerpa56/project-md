package scratch.coding.repository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.TableNumber;

public interface NumberRepository extends JpaRepository<TableNumber, Long> {

	Optional<TableNumber> findByValue_Id(Long valueId);

	List<TableNumber> findByValue_IdIn(Collection<Long> valueIds);
}
