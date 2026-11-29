package scratch.coding.dao.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.persistence.EntityNotFoundException;
import scratch.coding.dao.repository.TablesRepository;
import scratch.coding.entities.TABLE_TABLE;

@Service
public class TablesService {
	
	@Autowired
	private TablesRepository tablesRepository;

	public TABLE_TABLE insertTables(TABLE_TABLE tables) {
		if (tables.getTableName() != null) {
			return tablesRepository.save(tables);
		}else{
			throw new EntityNotFoundException("Table Name is" + tables.getTableName());
		}		
	}
	
	public TABLE_TABLE updateTables(TABLE_TABLE tables) {
		return tablesRepository.save(tables);
	}

	public TABLE_TABLE readTables(Long id) {
		return tablesRepository.findById(id).get();
	}
}
