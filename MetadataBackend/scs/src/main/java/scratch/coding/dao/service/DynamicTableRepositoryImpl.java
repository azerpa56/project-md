package scratch.coding.dao.service;


import java.sql.Date;

import org.springframework.stereotype.Repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import scratch.coding.dao.repository.DynamicTableRepository;
import scratch.coding.entities.BooleanTable;
import scratch.coding.entities.ClobTable;
import scratch.coding.entities.Customer;
import scratch.coding.entities.DateTable;
import scratch.coding.entities.NumberTable;
import scratch.coding.entities.StringTable;
import jakarta.persistence.Query;
import jakarta.transaction.Transactional;

@Repository
public class DynamicTableRepositoryImpl implements DynamicTableRepository {

	@PersistenceContext
    private EntityManager entityManager;

    public <T>T getTableValues(String tableName, Long entityId, Class<?> clazz) {
        String sql = "SELECT * FROM " + tableName + " WHERE ENTITY_ID = :entityId";
        Query query = entityManager.createNativeQuery(sql, clazz);
        query.setParameter("entityId", entityId);
        return (T) query.getSingleResult();
    }
    
    public <T>T getTypeValues(String tableName, Long dataTypeId, Class<?> clazz) {
        String sql = "SELECT * FROM " + tableName + " WHERE DATA_TYPE_ID = :dataTypeId";
        Query query = entityManager.createNativeQuery(sql, clazz);
        query.setParameter("dataTypeId", dataTypeId);
        return (T) query.getSingleResult();
    }
    

    public Customer getCustomerByDomain(String domain) {
        String sql = "select * from scs.customer_table where entity_id=(select customer_id from scs.app_table where domain=:domain)";
        Query query = entityManager.createNativeQuery(sql, Customer.class);
        query.setParameter("domain", domain);
        return (Customer)query.getSingleResult();
    }
    
    public  <T>T insertValue(String dataType, T value) {
        String sql = "INSERT INTO scs."+ dataType + " (value) VALUES ('"+value+"')";
        Query query = entityManager.createNativeQuery(sql);
        return (T) query.getSingleResult();
        
    }
    @Transactional
    public <T>T  insertValueAndReturnObject(String dataType, Object value, Class<?> clazz) {
    	 try {
			String sqlInsert = "INSERT INTO scs." + dataType + " (value) VALUES (:value)";
			    Query insertQuery = entityManager.createNativeQuery(sqlInsert);
			    insertQuery.setParameter("value", value);
			    insertQuery.executeUpdate();
			System.out.println("value "+value);
//        // Retrieve the newly inserted row
			String sqlSelect = "SELECT * FROM scs." + dataType + " WHERE value ='"+value+"' ORDER BY data_type_id DESC LIMIT 1"; // Assuming you have an 'id' column
			Query selectQuery = entityManager.createNativeQuery(sqlSelect, clazz); // Replace YourEntityClass with the actual class
			
			return (T)selectQuery.getSingleResult();
		} catch (Exception e) {
			// TODO Auto-generated catch block
			System.out.println(e.getMessage());
			e.printStackTrace();
			return null;
			
		}
    }
    
    @Transactional
    public <T>T insertDataString(String value){
    	String sqlInsert = "INSERT INTO scs.string_table (value) VALUES (:value)";
    	Query insertQuery = entityManager.createNativeQuery(sqlInsert);
	    insertQuery.setParameter("value", value);
	    insertQuery.executeUpdate();
	    
	    String sqlSelect = "SELECT * FROM scs.string_table WHERE value ='"+value+"' ORDER BY data_type_id DESC LIMIT 1"; // Assuming you have an 'id' column
		Query selectQuery = entityManager.createNativeQuery(sqlSelect, StringTable.class); // Replace YourEntityClass with the actual class
		
	    return (T)selectQuery.getSingleResult();
    }

//    @Transactional
//    public <T>T insertDataClob(String value){
//    	String sqlInsert = "INSERT INTO scs.clob_table (value) VALUES (:value)";
//    	Query insertQuery = entityManager.createNativeQuery(sqlInsert);
//	    insertQuery.setParameter("value", value);
//	    insertQuery.executeUpdate();
//	    
//	    String sqlSelect = "SELECT * FROM scs.clob_table WHERE value ='"+value+"' ORDER BY data_type_id DESC LIMIT 1"; // Assuming you have an 'id' column
//		Query selectQuery = entityManager.createNativeQuery(sqlSelect, ClobTable.class); // Replace YourEntityClass with the actual class
//		
//	    return (T)selectQuery.getSingleResult();
//    }
    
    @Transactional
    public <T> T insertDataClob(String value) {
        String sqlInsert = "INSERT INTO scs.clob_table (value) VALUES (:value) RETURNING *";
        
        Query insertQuery = entityManager.createNativeQuery(sqlInsert, ClobTable.class);
        insertQuery.setParameter("value", value);
        
        ClobTable result = (ClobTable) insertQuery.getSingleResult();
        return (T) result;
    }
    
    @Transactional
	public <T>T insertDataBoolean(Boolean value) {
    	String sqlInsert = "INSERT INTO scs.boolean_table (value) VALUES (:value)";
    	Query insertQuery = entityManager.createNativeQuery(sqlInsert);
	    insertQuery.setParameter("value", value);
	    insertQuery.executeUpdate();

	    String sqlSelect = "SELECT * FROM scs.boolean_table WHERE value ='"+value+"' ORDER BY data_type_id DESC LIMIT 1"; // Assuming you have an 'id' column
		Query selectQuery = entityManager.createNativeQuery(sqlSelect, BooleanTable.class); // Replace YourEntityClass with the actual class
	    return (T)selectQuery.getSingleResult();
//	    return (T) "done";
	}
    
    @Transactional
    public <T>T insertDataNumber(Double value){
    	String sqlInsert = "INSERT INTO scs.number_table (value) VALUES (:value)";
    	Query insertQuery = entityManager.createNativeQuery(sqlInsert);
	    insertQuery.setParameter("value", value);
	    insertQuery.executeUpdate();
	    
	    String sqlSelect = "SELECT * FROM scs.number_table WHERE value ='"+value+"' ORDER BY data_type_id DESC LIMIT 1";
		Query selectQuery = entityManager.createNativeQuery(sqlSelect, NumberTable.class);
		
	    return (T)selectQuery.getSingleResult();
    }

    @Transactional
	public <T> T insertDataDate(java.util.Date date) {
    	String sqlInsert = "INSERT INTO scs.date_table (value) VALUES (:value)";
    	Query insertQuery = entityManager.createNativeQuery(sqlInsert);
	    insertQuery.setParameter("value", date);
	    insertQuery.executeUpdate();

	    String sqlSelect = "SELECT * FROM scs.date_table WHERE value ='"+date+"' ORDER BY data_type_id DESC LIMIT 1";
		Query selectQuery = entityManager.createNativeQuery(sqlSelect, DateTable.class);
		
	    return (T)selectQuery.getSingleResult();
	}
    
}

