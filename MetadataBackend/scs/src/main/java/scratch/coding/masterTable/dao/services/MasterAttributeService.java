package scratch.coding.masterTable.dao.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.masterTable.dao.MasterAttributeRepository;
import scratch.coding.masterTable.models.MasterAttribute;

@Service
public class MasterAttributeService {

	@Autowired
	private MasterAttributeRepository masterAttributeRepository;
	
	public MasterAttribute insertMasterAttribute(MasterAttribute masterAttribute) {
		return masterAttributeRepository.save(masterAttribute);
	}
}
