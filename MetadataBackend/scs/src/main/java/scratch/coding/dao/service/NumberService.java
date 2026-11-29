package scratch.coding.dao.service;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.dao.repository.NumberRepository;
import scratch.coding.entities.NumberTable;

@Service
public class NumberService {
	
	@Autowired
	private NumberRepository numberRepository;
	
	public NumberTable insertNumber(NumberTable number) {
		return numberRepository.save(number);
	}

	public NumberTable updateNumber(NumberTable number) {
		return numberRepository.save(number);
	}

}
