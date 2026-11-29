package scratch.coding.service;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.entities.TableNumber;
import scratch.coding.repository.NumberRepository;

@Service
public class NumberService {
	
	@Autowired
	private NumberRepository numberRepository;
	
	public TableNumber insertNumber(TableNumber number) {
		return numberRepository.save(number);
	}

	public TableNumber updateNumber(TableNumber number) {
		return numberRepository.save(number);
	}

}
