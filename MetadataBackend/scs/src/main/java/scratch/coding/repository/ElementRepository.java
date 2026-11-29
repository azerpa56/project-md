package scratch.coding.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import scratch.coding.entities.App;
import scratch.coding.entities.Element;

public interface ElementRepository extends JpaRepository<Element, Long> {

	@Query("select e from Element e where e.app = :app order by e.position asc nulls last, e.ElementId asc")
	List<Element> findPageElements(@Param("app") App app);

	@Modifying(flushAutomatically = true, clearAutomatically = true)
	@Query("update Element e set e.parent = null where e.app = :app")
	void detachParents(@Param("app") App app);

	@Modifying(flushAutomatically = true, clearAutomatically = true)
	@Query("delete from Element e where e.app = :app")
	void deleteByApp(@Param("app") App app);
}
