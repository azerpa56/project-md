package scratch.coding.dao.service;


import java.util.HashSet;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import scratch.coding.dao.repository.DataTypeRepository;
import scratch.coding.entities.Attribute;
import scratch.coding.entities.DataTypeTable;

@Service
public class DataTypeService{
	
	@Autowired
	private DataTypeRepository dataTypeRepository;

	public DataTypeTable insertDataType(DataTypeTable dataType) {
		return dataTypeRepository.save(dataType);
	}
	
	public DataTypeTable updateDataType(DataTypeTable dataType) {
		return dataTypeRepository.save(dataType);
	}
	
	public DataTypeTable getById(Long id) {
		return dataTypeRepository.findById(id).get();
	}

	public Set<DataTypeTable> getAllDataTypeTable(){
		Set<DataTypeTable> dataTypeTable = new HashSet<DataTypeTable>();
		dataTypeRepository.findAll().forEach(dataTypeTable::add);
		return dataTypeTable;
	}

}
