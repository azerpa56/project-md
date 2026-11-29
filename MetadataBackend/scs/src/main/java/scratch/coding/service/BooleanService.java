package scratch.coding.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.entities.TableBoolean;
import scratch.coding.repository.BooleanRepository;

@Service
public class BooleanService{
	
	@Autowired
	private BooleanRepository booleanRepository;

	public TableBoolean insertBoolean(TableBoolean tableBoolean) {
		return booleanRepository.save(tableBoolean);
	}
	
	public TableBoolean updateBoolean(TableBoolean tableBoolean) {
		return booleanRepository.save(tableBoolean);
	}

}
