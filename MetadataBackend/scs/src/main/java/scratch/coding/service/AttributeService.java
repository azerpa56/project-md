package scratch.coding.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scratch.coding.entities.Attribute;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.AttributeRepository;

@Service
public class AttributeService {

	@Autowired
	private AttributeRepository repository;

	public Attribute insertAttribute(Attribute entity) {
		return repository.save(entity);
	}

	public Attribute updateAttribute(Attribute entity) {
		return repository.save(entity);
	}

	public List<Attribute> findAll() {
		return repository.findAll();
	}

	public Attribute findById(Long id) {
		return repository.findById(id).orElseThrow(() -> new NotFoundException("Attribute", id));
	}

	@Transactional
	public Attribute create(Attribute entity) {
		entity.setAttributeId(null);
		return repository.save(entity);
	}

	@Transactional
	public Attribute update(Long id, Attribute changes) {
		Attribute entity = findById(id);
		entity.setLabel(changes.getLabel());
		return repository.save(entity);
	}

	@Transactional
	public void delete(Long id) {
		repository.delete(findById(id));
	}
}
