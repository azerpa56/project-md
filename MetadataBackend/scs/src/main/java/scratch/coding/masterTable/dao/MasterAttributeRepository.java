package scratch.coding.masterTable.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.masterTable.models.MasterAttribute;

public interface MasterAttributeRepository extends JpaRepository<MasterAttribute, Long> {

}
