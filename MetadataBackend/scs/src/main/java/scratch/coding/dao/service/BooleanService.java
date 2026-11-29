package scratch.coding.dao.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.dao.repository.BooleanRepository;
import scratch.coding.entities.BooleanTable;

@Service
public class BooleanService{
	
	@Autowired
	private BooleanRepository booleanRepository;

	public BooleanTable insertBoolean(BooleanTable tableBoolean) {
		return booleanRepository.save(tableBoolean);
	}
	
	public BooleanTable updateBoolean(BooleanTable tableBoolean) {
		return booleanRepository.save(tableBoolean);
	}

}
