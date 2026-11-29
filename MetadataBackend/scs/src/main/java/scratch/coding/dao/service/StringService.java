package scratch.coding.dao.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.dao.repository.StringRepository;
import scratch.coding.entities.StringTable;

@Service
public class StringService{
	
	@Autowired
	private StringRepository stringRepository;
	
	public StringTable insertString(StringTable value) {
		return stringRepository.save(value);
	}

	public StringTable updateTableString(StringTable tableString) {
		return stringRepository.save(tableString);
	}
}
