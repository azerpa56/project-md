package scratch.coding.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.DataTypeTable;

public interface DataTypeRepository extends JpaRepository<DataTypeTable, Long>{

}
