package scratch.coding.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.NumberTable;

public interface NumberRepository extends JpaRepository<NumberTable, Long> {

}
