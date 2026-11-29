package scratch.coding.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.Tables;

public interface TablesRepository extends JpaRepository<Tables, Long> {

	Optional<Tables> findByTableName(String tableName);
}
