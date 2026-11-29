package scratch.coding.dao.service;


import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Base64;
import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.persistence.EntityNotFoundException;
import scratch.coding.dao.repository.StringRepository;
import scratch.coding.dao.repository.ValueRepository;
import scratch.coding.entities.App;
import scratch.coding.entities.BooleanTable;
import scratch.coding.entities.ClobTable;
import scratch.coding.entities.Customer;
import scratch.coding.entities.DataTypeTable;
import scratch.coding.entities.DateTable;
import scratch.coding.entities.Element;
import scratch.coding.entities.NumberTable;
import scratch.coding.entities.StringTable;
import scratch.coding.entities.Value;

@Service
public class ValueService {
	
	@Autowired
	private DynamicTableRepositoryImpl dynamicTableRepositoryImpl;
	
	@Autowired
	private ValueRepository valueRepository;
	
	@Autowired
	private DataTypeService dataTypeService;
	
	public Value insertValue(Value value) {
		return valueRepository.save(value);
	}
	
	public Value updateValue(Long id, Value valueChange) {
	    Value existValue = valueRepository.findByIdValue(id);
	    if (existValue == null) {
	        throw new EntityNotFoundException("ID: " + id + "not already exists in Value Table!");
	    }else {
	    	Value dataValue = valueRepository.getValue(id);
	    	dataValue.setAttribute(valueChange.getAttribute());
	    	dataValue.setDataTypeTableId(valueChange.getDataTypeTableId());
	    	dataValue.setEntityId(valueChange.getEntityId());
	    	dataValue.setTables(valueChange.getTables());
	    	
			Object obj = insertDataType(valueChange.getDataTypeTableId().getType(), valueChange.getValue());
			Long dataTypeId = 0l;
			if(obj instanceof StringTable) dataTypeId =  ((StringTable)obj).getDataTypeId();
			if(obj instanceof ClobTable) dataTypeId =  ((ClobTable)obj).getDataTypeId();
			if(obj instanceof BooleanTable) dataTypeId =  ((BooleanTable)obj).getDataTypeId();
			if(obj instanceof NumberTable) dataTypeId =  ((NumberTable)obj).getDataTypeId();
			if(obj instanceof DateTable) dataTypeId =  ((DateTable)obj).getDataTypeId();
			valueChange.setDataTypeEntityId(dataTypeId);
	    	
	        return valueRepository.save(dataValue);
	    }
	}
	
	public Value updateValueWithApp(Value valueChange) {

			Object obj = insertDataType(valueChange.getDataTypeTableId().getType(), valueChange.getValue());
			Long dataTypeId = 0l;
			if(obj instanceof StringTable) dataTypeId =  ((StringTable)obj).getDataTypeId();
			if(obj instanceof ClobTable) dataTypeId =  ((ClobTable)obj).getDataTypeId();
			if(obj instanceof BooleanTable) dataTypeId =  ((BooleanTable)obj).getDataTypeId();
			if(obj instanceof NumberTable) dataTypeId =  ((NumberTable)obj).getDataTypeId();
			if(obj instanceof DateTable) dataTypeId =  ((DateTable)obj).getDataTypeId();
			valueChange.setDataTypeEntityId(dataTypeId);

			return valueRepository.save(valueChange);
	}
	
	public List<Value> readAllValue(){
		return valueRepository.findAll();	
	}

	@SuppressWarnings("unchecked")
	public <T>T getValues(String tableName, Long entityId){
		tableName = tableName.toLowerCase();
		switch(tableName) {
		case "scs.app_table":
			return (T)dynamicTableRepositoryImpl.getTableValues(tableName, entityId, App.class);
		case "scs.customer_table":
			return (T)dynamicTableRepositoryImpl.getTableValues(tableName, entityId, Customer.class);
		case "scs.element_table":
			return (T)dynamicTableRepositoryImpl.getTableValues(tableName, entityId, Element.class);
		case "scs.string_table":
			return (T)dynamicTableRepositoryImpl.getTypeValues(tableName, entityId, StringTable.class);
		case "scs.clob_table":
			return (T)dynamicTableRepositoryImpl.getTypeValues(tableName, entityId, ClobTable.class);
		case "scs.boolean_table":
			return (T)dynamicTableRepositoryImpl.getTypeValues(tableName, entityId, BooleanTable.class);
		case "scs.number_table":
			return (T)dynamicTableRepositoryImpl.getTypeValues(tableName, entityId, NumberTable.class);
		case "scs.date_table":
			return (T)dynamicTableRepositoryImpl.getTypeValues(tableName, entityId, DateTable.class);
		default:
			throw new RuntimeException(tableName+" not a table");
		}
	
	}
	
	@SuppressWarnings("rawtypes")
	public <T>List<Value> getCompletValues(){
		List<Value> listValues = valueRepository.findAll();
		for(Value value:listValues) {
			T tableValues = getValues("scs." + value.getTables().getTableName(), value.getEntityId());
			value.setTable(tableValues);
			T typeValues = getValues("scs." + value.getDataTypeTableId().getType(), value.getDataTypeEntityId());
			value.setValue(typeValues);
		}
		return listValues;
	}
	
	@SuppressWarnings("rawtypes")
	public <T>void setValues(List<Value> listValues){
		for(Value value:listValues) {
			T tableValues = getValues("scs." + value.getTables().getTableName(), value.getEntityId());
			value.setTable(tableValues);
			
			T typeValues = getValues("scs." + value.getDataTypeTableId().getType(), value.getDataTypeEntityId());
			value.setValue(typeValues);
		}
	}
	
	public <T>List<Value> getValuesByAppDomain(String domain){
		List<Value> listValues = valueRepository.getValuesByAppDomain(domain);
		for(Value value:listValues) {
			System.out.println("here "+value);
			T tableValues = getValues("scs." + value.getTables().getTableName(), value.getEntityId());
			value.setTable(tableValues);
			T typeValues = getValues("scs." + value.getDataTypeTableId().getType(), value.getDataTypeEntityId());
			value.setValue(typeValues);
			
		}
		return listValues;
	}
	
	public <T>List<Value> getValuesCustomerId(Long customerId){
		List<Value> listValues = valueRepository.getValuesByCustomerId(customerId);
		for(Value value:listValues) {
			T tableValues = getValues("scs." + value.getTables().getTableName(), value.getEntityId());
			value.setTable(tableValues);
			T typeValues = getValues("scs." + value.getDataTypeTableId(), value.getDataTypeEntityId());
			value.setValue(typeValues);
			System.out.println("here "+value);
		}
		return listValues;
	}

	public Value createValue(Value value) {

		try {
			DataTypeTable dataTypeTable = dataTypeService.getById(value.getDataTypeTableId().getDataTypeId());
			Object obj = insertValues(dataTypeTable.getType(), value.getValue().toString());
			Long dataTypeId = 0l;
			if(obj instanceof StringTable) dataTypeId =  ((StringTable)obj).getDataTypeId();
			if(obj instanceof ClobTable) dataTypeId =  ((ClobTable)obj).getDataTypeId();
			if(obj instanceof BooleanTable) dataTypeId =  ((BooleanTable)obj).getDataTypeId();
			if(obj instanceof NumberTable) dataTypeId =  ((NumberTable)obj).getDataTypeId();
			if(obj instanceof DateTable) dataTypeId =  ((DateTable)obj).getDataTypeId();
			value.setDataTypeEntityId(dataTypeId);
			valueRepository.save(value);
			return value;
		} catch (Exception e) {
			// TODO Auto-generated catch block
			System.out.println(e.getMessage());
			e.printStackTrace();
			return null;
		}
	}
	
	@SuppressWarnings("unchecked")
	private <T>T insertValues(String tableName, T value){
		try {
			tableName = tableName.toLowerCase();
			switch(tableName) {
			case "string_table":
				return (T)dynamicTableRepositoryImpl.insertValueAndReturnObject(tableName, value.toString(), StringTable.class);
			case "boolean_table":
				return (T)dynamicTableRepositoryImpl.insertValueAndReturnObject(tableName, value.toString(), BooleanTable.class);
			case "number_table":
				return (T)dynamicTableRepositoryImpl.insertValueAndReturnObject(tableName, value.toString(), NumberTable.class);
			case "clob_table":
				return dynamicTableRepositoryImpl.insertValueAndReturnObject(tableName, value.toString(), ClobTable.class);
			case "date_table":
				return (T)dynamicTableRepositoryImpl.insertValueAndReturnObject(tableName, value.toString(), DateTable.class);
			default:
				throw new RuntimeException(tableName+" not a table");
			}
		} catch (Exception e) {
			// TODO Auto-generated catch block
			System.out.println(e.getMessage());
			e.printStackTrace();
			return null;
		}
	
	}
	
	public Value insertValueAll(Value value) {
		Object obj = insertDataType(value.getDataTypeTableId().getType(), value.getValue());
		Long dataTypeId = 0l;
		if(obj instanceof StringTable) dataTypeId =  ((StringTable)obj).getDataTypeId();
		if(obj instanceof ClobTable) dataTypeId =  ((ClobTable)obj).getDataTypeId();
		if(obj instanceof BooleanTable) dataTypeId =  ((BooleanTable)obj).getDataTypeId();
		if(obj instanceof NumberTable) dataTypeId =  ((NumberTable)obj).getDataTypeId();
		if(obj instanceof DateTable) dataTypeId =  ((DateTable)obj).getDataTypeId();
		value.setDataTypeEntityId(dataTypeId);
		return valueRepository.save(value);
	}
	
	public void setValueWithDataType(Value value) {
		Object obj = insertDataType(value.getDataTypeTableId().getType(), value.getValue());
		Long dataTypeId = 0l;
		if(obj instanceof StringTable) dataTypeId =  ((StringTable)obj).getDataTypeId();
		if(obj instanceof ClobTable) dataTypeId =  ((ClobTable)obj).getDataTypeId();
		if(obj instanceof BooleanTable) dataTypeId =  ((BooleanTable)obj).getDataTypeId();
		if(obj instanceof NumberTable) dataTypeId =  ((NumberTable)obj).getDataTypeId();
		if(obj instanceof DateTable) dataTypeId =  ((DateTable)obj).getDataTypeId();
		value.setDataTypeEntityId(dataTypeId);
	}
	
	private <T>T insertDataType(String tableName, T value) {
		tableName = tableName.toLowerCase();
		switch(tableName) {
		case "string_table":
			return dynamicTableRepositoryImpl.insertDataString(value.toString());
		case "boolean_table":
			return dynamicTableRepositoryImpl.insertDataBoolean(Boolean.parseBoolean(value.toString()));
		case "number_table":
			return dynamicTableRepositoryImpl.insertDataNumber(Double.parseDouble(value.toString()));
		case "clob_table":
//			return dynamicTableRepositoryImpl.insertDataClob(new String( Base64.getEncoder().encode(value.toString().getBytes())));
			return dynamicTableRepositoryImpl.insertDataClob(value.toString());
		case "date_table":
			try {
		        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd");
		        Date date = formatter.parse(value.toString());
		        return dynamicTableRepositoryImpl.insertDataDate(date);
		    } catch (ParseException e) {
		        System.err.println("Error al parsear la fecha: " + e.getMessage());
		        return null;
		    }
		default:
			throw new RuntimeException(tableName + " not a table");
		}
		}
	
}






















