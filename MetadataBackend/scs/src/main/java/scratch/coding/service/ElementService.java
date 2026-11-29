package scratch.coding.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scratch.coding.dto.ElementDTO;
import scratch.coding.entities.Element;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.AppRepository;
import scratch.coding.repository.ElementRepository;

@Service
public class ElementService {

	@Autowired
	private ElementRepository repository;
	@Autowired
	private AppRepository appRepository;
	@Autowired
	private ValueService valueService;

	public Element insertElement(Element entity) {
		return repository.save(entity);
	}

	public Element updateElement(Element entity) {
		return repository.save(entity);
	}

	@Transactional(readOnly = true)
	public List<ElementDTO> findAll() {
		return repository.findAll().stream().map(ElementDTO::from).toList();
	}

	@Transactional(readOnly = true)
	public ElementDTO findById(Long id) {
		return ElementDTO.from(load(id));
	}

	@Transactional
	public ElementDTO create(ElementDTO dto) {
		Element element = new Element();
		apply(dto, element);
		return ElementDTO.from(repository.save(element));
	}

	@Transactional
	public ElementDTO update(Long id, ElementDTO dto) {
		Element element = load(id);
		apply(dto, element);
		return ElementDTO.from(repository.save(element));
	}

	/** Deletes the element and its EAV values. Fails with 409 while it still has children. */
	@Transactional
	public void delete(Long id) {
		Element element = load(id);
		valueService.deleteForEntities("element", List.of(id));
		repository.delete(element);
	}

	private Element load(Long id) {
		return repository.findById(id).orElseThrow(() -> new NotFoundException("Element", id));
	}

	private void apply(ElementDTO dto, Element element) {
		element.setName(dto.name());
		element.setSection(dto.section());
		element.setPosition(dto.position());
		Long appId = dto.appId();
		element.setApp(appId == null ? null
				: appRepository.findById(appId).orElseThrow(() -> new NotFoundException("App", appId)));
		Long parentId = dto.parentId();
		if (parentId != null && parentId.equals(element.getElementId())) {
			throw new IllegalArgumentException("An element cannot be its own parent");
		}
		element.setParent(parentId == null ? null : load(parentId));
	}
}
