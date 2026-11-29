package scratch.coding.dao.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import scratch.coding.entities.Value;


public interface ValueRepository extends JpaRepository<Value, Long> {

	@Query(value="select * from scs.value_table \r\n"
			+ "	where table_id=(select table_id from scs.tables_table where table_name='app_table') and\r\n"
			+ "	entity_id=(select entity_id from scs.app_table where domain=?1)", nativeQuery = true)
	public List<Value> getValuesByAppDomain(String domain);
	
	@Query(value="select * from scs.value_table \r\n"
			+ "	where table_id=(select table_id from scs.tables_table where table_name='CUSTOMER_TABLE') and\r\n"
			+ "	entity_id=(select entity_id from scs.customer_table where entity_id=?1)", nativeQuery = true)
	public List<Value> getValuesByCustomerId(Long CustomerId);
	
	@Query(value="select * from scs.value_table where value_id=?1", nativeQuery = true)
	public Value findByIdValue(Long valueId);
 
	@Query(value="select * from scs.value_table where value_id=?1", nativeQuery = true)
	public <T>Value<T> getValue(Long valueId);
}
