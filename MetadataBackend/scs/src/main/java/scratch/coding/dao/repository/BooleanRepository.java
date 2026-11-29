package scratch.coding.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.BooleanTable;

public interface BooleanRepository extends JpaRepository<BooleanTable, Long> {

}
