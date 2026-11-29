package scratch.coding.dao.repository;

import java.util.List;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.App;

public interface AppRepository extends JpaRepository<App, Long> {
	
	@Query(value="select * from scs.app_table where domain=?1", nativeQuery = true)
	public App getAppDomain(String domain);

	@Query(value="select * from scs.app_table where customer_id=?1", nativeQuery = true)
	public List<App> getCustomer(Long customerId);

	@Query(value="select * from scs.app_table where entity_id=?1", nativeQuery = true)
	public App getAppById(Long appId);
}
