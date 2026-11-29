package scratch.coding.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import scratch.coding.entities.App;

public interface AppRepository extends JpaRepository<App, Long> {

	// Explicit JPQL: the entity field is named "Domain" (capital D), which derived queries don't resolve
	@Query("select a from App a where a.Domain = :domain")
	Optional<App> findByDomain(@Param("domain") String domain);
}
