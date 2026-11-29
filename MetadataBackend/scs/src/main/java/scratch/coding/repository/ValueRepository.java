package scratch.coding.repository;

import java.util.Collection;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import scratch.coding.entities.Value;

public interface ValueRepository extends JpaRepository<Value, Long> {

	/** All EAV values of the given rows of one table, in insertion order. */
	@Query("select v from Value v left join fetch v.Attribute "
			+ "where v.Tables.tableName = :table and v.entityId in :ids order by v.id")
	List<Value> findForEntities(@Param("table") String table, @Param("ids") Collection<Long> ids);
}
