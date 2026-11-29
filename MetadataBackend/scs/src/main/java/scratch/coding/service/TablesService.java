package scratch.coding.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scratch.coding.entities.Tables;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.TablesRepository;

@Service
public class TablesService {

	@Autowired
	private TablesRepository repository;

	public Tables insertTables(Tables entity) {
		return repository.save(entity);
	}

	public Tables updateTables(Tables entity) {
		return repository.save(entity);
	}

	public List<Tables> findAll() {
		return repository.findAll();
	}

	public Tables findById(Long id) {
		return repository.findById(id).orElseThrow(() -> new NotFoundException("Tables", id));
	}

	@Transactional
	public Tables create(Tables entity) {
		entity.setTablesId(null);
		return repository.save(entity);
	}

	@Transactional
	public Tables update(Long id, Tables changes) {
		Tables entity = findById(id);
		entity.setTableName(changes.getTableName());
		return repository.save(entity);
	}

	@Transactional
	public void delete(Long id) {
		repository.delete(findById(id));
	}
}
