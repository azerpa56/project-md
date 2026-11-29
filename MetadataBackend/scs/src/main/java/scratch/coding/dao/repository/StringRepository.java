package scratch.coding.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import scratch.coding.entities.StringTable;

public interface StringRepository extends JpaRepository<StringTable, Long> {


}
