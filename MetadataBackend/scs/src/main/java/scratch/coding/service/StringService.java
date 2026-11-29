package scratch.coding.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.entities.TableString;
import scratch.coding.repository.StringRepository;

@Service
public class StringService{
	
	@Autowired
	private StringRepository stringRepository;
	
	public TableString insertString(TableString tableString) {
		return stringRepository.save(tableString);
	}

	public TableString updateTableString(TableString tableString) {
		return stringRepository.save(tableString);
	}
}
