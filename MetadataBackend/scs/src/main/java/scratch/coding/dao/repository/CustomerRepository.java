package scratch.coding.dao.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import scratch.coding.entities.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

	@Query(value="select * from scs.customer_table where entity_id=?1", nativeQuery = true)
	public Customer getCustomerId(Long entity_id);
	
	@Query(value="select * from scs.customer_table where email=?1", nativeQuery = true)
	public Customer getCustomerEmail(String email);
	
}
