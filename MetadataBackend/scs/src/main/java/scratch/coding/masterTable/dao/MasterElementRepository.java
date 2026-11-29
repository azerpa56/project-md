package scratch.coding.masterTable.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import scratch.coding.masterTable.models.MasterElement;
import scratch.coding.masterTable.models.MasterElementPK;

public interface MasterElementRepository extends JpaRepository<MasterElement, MasterElementPK > {

	@Query(value="select * from scs.master_element where app_id=?1", nativeQuery = true)
	public List<MasterElement> findByAppId(Long appId);

}
