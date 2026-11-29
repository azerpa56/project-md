package scratch.coding.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.DateTable;

public interface DateRepository extends JpaRepository<DateTable, Long> {

}
