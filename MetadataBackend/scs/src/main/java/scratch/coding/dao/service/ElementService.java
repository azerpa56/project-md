package scratch.coding.dao.service;


import java.util.HashSet;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.dao.repository.ElementRepository;
import scratch.coding.entities.Element;

@Service
public class ElementService {
	
	@Autowired
	private ElementRepository elementRepository;

	public Element insertElement(Element element) {
		return elementRepository.save(element);
	}
	
	public Element updateElement(Element element) {
		return elementRepository.save(element);
	}
	
	public Element readElement(Long id) {
		return elementRepository.findById(id).get();
	}

	public Set<Element> getAllElements(){
		Set<Element> elements = new HashSet<Element>();
		elementRepository.findAll().forEach(elements::add);
		return elements;
	}
}
