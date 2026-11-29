package scratch.coding.repository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.TableString;

public interface StringRepository extends JpaRepository<TableString, Long> {

	Optional<TableString> findByValue_Id(Long valueId);

	List<TableString> findByValue_IdIn(Collection<Long> valueIds);
}
