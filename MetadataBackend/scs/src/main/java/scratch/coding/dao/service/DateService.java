package scratch.coding.dao.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.dao.repository.DateRepository;
import scratch.coding.entities.DateTable;

@Service
public class DateService {
	
	@Autowired
	private DateRepository dateRepository;


	public DateTable insertDate(DateTable tableDate) {
		return dateRepository.save(tableDate);
	}
	
	public DateTable updateDate(DateTable tableDate) {
		return dateRepository.save(tableDate);
	}
}
