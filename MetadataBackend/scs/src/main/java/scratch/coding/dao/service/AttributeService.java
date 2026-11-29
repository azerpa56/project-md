package scratch.coding.dao.service;


import java.util.HashSet;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.dao.repository.AttributeRepository;
import scratch.coding.entities.Attribute;
import scratch.coding.entities.Element;

@Service
public class AttributeService{
	
	@Autowired
	private AttributeRepository attributeRepository;
	
	public Attribute insertAttribute(Attribute attribute) {
		return attributeRepository.save(attribute);
	}

	public Attribute updateAttribute(Attribute attribute) {
		return attributeRepository.save(attribute);
	}
	
	public Attribute readAttribute(Long Id) {
		return attributeRepository.findById(Id).get();
	}
	
	public Set<Attribute> getAllAttributes(){
		Set<Attribute> attributes = new HashSet<Attribute>();
		attributeRepository.findAll().forEach(attributes::add);
		return attributes;
	}
}
