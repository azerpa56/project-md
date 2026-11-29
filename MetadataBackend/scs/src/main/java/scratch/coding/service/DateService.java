package scratch.coding.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import scratch.coding.entities.TableDate;
import scratch.coding.repository.DateRepository;

@Service
public class DateService {
	
	@Autowired
	private DateRepository dateRepository;


	public TableDate insertDate(TableDate tableDate) {
		return dateRepository.save(tableDate);
	}
	
	public TableDate updateDate(TableDate tableDate) {
		return dateRepository.save(tableDate);
	}
}
