package scratch.coding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import scratch.coding.entities.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
	
}
