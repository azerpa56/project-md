package scratch.coding;

import java.sql.Date;
import java.text.SimpleDateFormat;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import jakarta.annotation.PostConstruct;
import scratch.coding.entities.App;
import scratch.coding.entities.Attribute;
import scratch.coding.entities.Customer;
import scratch.coding.entities.Element;
import scratch.coding.entities.TableBoolean;
import scratch.coding.entities.TableDate;
import scratch.coding.entities.TableNumber;
import scratch.coding.entities.TableString;
import scratch.coding.entities.Tables;
import scratch.coding.entities.Value;
import scratch.coding.repository.AppRepository;
import scratch.coding.repository.AttributeRepository;
import scratch.coding.repository.BooleanRepository;
import scratch.coding.repository.CustomerRepository;
import scratch.coding.repository.DateRepository;
import scratch.coding.repository.ElementRepository;
import scratch.coding.repository.NumberRepository;
import scratch.coding.repository.StringRepository;
import scratch.coding.repository.TablesRepository;
import scratch.coding.repository.ValueRepository;
import scratch.coding.service.AppService;
import scratch.coding.service.AttributeService;
import scratch.coding.service.BooleanService;
import scratch.coding.service.CustomerService;
import scratch.coding.service.DateService;
import scratch.coding.service.ElementService;
import scratch.coding.service.NumberService;
import scratch.coding.service.StringService;
import scratch.coding.service.TablesService;
import scratch.coding.service.ValueService;

@SpringBootApplication
public class ScsApplication {
//	
//	@Autowired
//	private ValueService valueService;
//	
//	@Autowired
//	private ValueRepository valueRepository;
//	
//	@Autowired
//	private AppService appService;
//
//	@Autowired
//	private AppRepository appRepository;
//	@Autowired
//	private AttributeService attributeService;
//	
//	@Autowired
//	private AttributeRepository attributeRepository;
//	
//	@Autowired
//	private BooleanService booleanService;
//	
//	@Autowired
//	private BooleanRepository booleanRepository;
//	
//	@Autowired
//	private CustomerService customerService;
//	
//	@Autowired
//	private CustomerRepository customerRepository;
//	
//	@Autowired
//	private DateService dateService;
//	
//	@Autowired
//	private DateRepository dateRepository;
//	
//	@Autowired
//	private ElementService elementService;
//	
//	@Autowired
//	private ElementRepository elementRepository;
//	
//	@Autowired
//	private NumberService numberService;
//	
//	@Autowired
//	private NumberRepository numberRepository;
//	
//	@Autowired
//	private StringService stringService;
//	
//	@Autowired 
//	private StringRepository stringRepository;
//	
//	@Autowired
//	private TablesService tablesService;
//	
//	@Autowired
//	private TablesRepository tablesRepository;
	
	public String date()
	{
	    SimpleDateFormat formato = new SimpleDateFormat("dd-MM-yyyy hh:mm aa");
	    long miliseconds = System.currentTimeMillis();
	    java.sql.Date date = new Date(miliseconds);
	    String dateFormateada = formato.format(date);
	    return dateFormateada;
	}
	
	public static void main(String[] args) {
		SpringApplication.run(ScsApplication.class, args);
	}
	

//	@PostConstruct
//	public void OperationCRUD(){
//		
//		//Insert Data
//			Value valueSave = new Value();
//			valueSave.setEntityId(1L);
//			valueSave.setAttributeId(1L);
//			valueSave.setDataTypeId(1L);
//			valueSave.setValueId(1L);
//			valueService.insertValue(valueSave);	
//			
//			App appSave = new App();
//			appSave.setTitle("scs");
//			appSave.setDomain("www.scs.com");
//			appSave.setStatus(true);
//			appService.insertApp(appSave);
//			
//			Attribute attributeSave = new Attribute();
//			attributeSave.setLabel("className");
//			attributeService.insertAttribute(attributeSave);
//			
//			TableBoolean tablebooleanSave = new TableBoolean();
//			tablebooleanSave.setValueId(1L);
//			tablebooleanSave.setValue(true);
//			booleanService.insertBoolean(tablebooleanSave);
//			
//			Customer customerSave = new Customer();
//			customerSave.setCustomerName("Alejandro");
//			customerSave.setCustomerPhone("0416-8920230");
//			customerSave.setStatus(true);
//			customerService.insertCustomer(customerSave);
//			
//			TableDate tableDateSave = new TableDate();
//			tableDateSave.setValueId(1L);
//			tableDateSave.setValue(date());
//			dateService.insertDate(tableDateSave);
//			
//			Element elementSave = new Element();
//			elementSave.setName("div");
//			elementService.insertElement(elementSave);
//			
//			TableNumber tableNumberSave = new TableNumber();
//			tableNumberSave.setValue(15.5);
//			numberService.insertNumber(tableNumberSave);
//			
//			TableString tableStringSave = new TableString();
//			tableStringSave.setValue("Palabra");
//			stringService.insertString(tableStringSave);
//			
//			Tables tablesSave = new Tables();
//			tablesSave.setTableName("Element");
//			tablesService.insertTables(tablesSave);
//			
//			//Read date save
//			List<Value> readValue = valueRepository.findAll();
//			readValue.forEach(readValues -> System.out.println("Value - " + readValues.getId() + " - " +  readValues.getAttributeId() + " - " + readValues.getDataTypeId() + " - " + readValues.getEntityId() + " - " +  readValues.getValueId()));
//			
//			List<App> readApp = appRepository.findAll();
//			readApp.forEach(readApps -> System.out.println("App - " + readApps.getAppId() + " - " + readApps.getTitle() + " - " + readApps.getDomain() + " - " + readApps.getStatus()));
//			
//			List<Attribute> readAttribute = attributeRepository.findAll();
//			readAttribute.forEach(readAttributes -> System.out.println("Attribute - " + readAttributes.getAttributeId() + " - " + readAttributes.getLabel()));
//			
//			List<TableBoolean> readBoolean = booleanRepository.findAll();
//			readBoolean.forEach(readBooleans -> System.out.println("Boolean - " + readBooleans.getBooleanId() + " - " + readBooleans.getValueId() + " - " + readBooleans.getValue()));
//			
//			List<Customer> readCustomer = customerRepository.findAll();
//			readCustomer.forEach(readCustomers -> System.out.println("Customer - " + readCustomers.getCustomerId() + " - " + readCustomers.getCustomerName() + " - " + readCustomers.getCustomerPhone() + " - " + readCustomers.getStatus()));
//			
//			List<TableDate> readTableDate = dateRepository.findAll();
//			readTableDate.forEach(readTableDates -> System.out.println("Date - " + readTableDates.getDateId() + " - " + readTableDates.getValueId()));
//			
//			List<Element> readElement = elementRepository.findAll();
//			readElement.forEach(readElements -> System.out.println("Element - " + readElements.getElementId() + " - " + readElements.getName()));
//			
//			List<TableNumber> readNumber = numberRepository.findAll();
//			readNumber.forEach(readNumbers -> System.out.println("Number - " + readNumbers.getNumberId() + " - " + readNumbers.getValueId() + " - " + readNumbers.getValue()));
//			
//			List<TableString> readString = stringRepository.findAll();
//			readString.forEach(readStrings -> System.out.println("String - " + readStrings.getStringId() + " - " + readStrings.getValueId() + " - " + readStrings.getValue()));
//			
//			List<Tables> readTables = tablesRepository.findAll();
//			readTables.forEach(readTable -> System.out.println("Tables - " + readTable.getIdTables() + " - " + readTable.getTableName()));
//
//			
//			//Update
//			Value updateValue = valueRepository.findById(1L).orElse(null);
//			updateValue.setEntityId(2L);
//			updateValue.setAttributeId(2L);
//			updateValue.setDataTypeId(2L);
//			updateValue.setValueId(2L);
//			valueService.updateValue(updateValue);	
//			
//			App updateApp = appRepository.findById(1L).orElse(null);
//			updateApp.setTitle("imp");
//			updateApp.setDomain("www.imp.com");
//			updateApp.setStatus(false);
//			appService.updateApp(updateApp);
//			
//			Attribute updateAttribute = attributeRepository.findById(1L).orElse(null);
//			updateAttribute.setLabel("type");
//			attributeService.updateAttribute(updateAttribute);
//			
//			TableBoolean updateBoolean = booleanRepository.findById(1L).orElse(null);
//			updateBoolean.setValueId(2L);
//			updateBoolean.setValue(false);
//			booleanService.updateBoolean(updateBoolean);
//			
//			Customer updateCustomer = customerRepository.findById(1L).orElse(null);
//			updateCustomer.setCustomerName("Junior");
//			updateCustomer.setCustomerPhone("0424-990255");
//			updateCustomer.setStatus(false);
//			customerService.updateCustomer(updateCustomer);
//			
//			TableDate updateTableDate = dateRepository.findById(1L).orElse(null);
//			updateTableDate.setValueId(2L);
//			updateTableDate.setValue(date());
//			dateService.updateDate(updateTableDate);
//			
//			Element updateElement = elementRepository.findById(1L).orElse(null);
//			updateElement.setName("nav");
//			elementService.updateElement(updateElement);
//			
//			TableNumber updateTableNumber = numberRepository.findById(1L).orElse(null);
//			updateTableNumber.setValue(50.5);
//			numberService.updateNumber(updateTableNumber);
//			
//			TableString tableStringUpdate = stringRepository.findById(1L).orElse(null);
//			tableStringUpdate.setValue("Nombre");
//			stringService.updateTableString(tableStringUpdate);
//			
//			Tables tablesUpdate = tablesRepository.findById(1L).orElse(null);
//			tablesUpdate.setTableName("App");
//			tablesService.updateTables(tablesUpdate);
//			
//			//Read date update
//			List<Value> readValue2 = valueRepository.findAll();
//			readValue2.forEach(readValues -> System.out.println("Value - " + readValues.getId() + " - " +  readValues.getAttributeId() + " - " + readValues.getDataTypeId() + " - " + readValues.getEntityId() + " - "  +  readValues.getValueId()));
//			
//			List<App> readApp2 = appRepository.findAll();
//			readApp2.forEach(readApps -> System.out.println("App - " + readApps.getAppId() + " - " + readApps.getTitle() + " - " + readApps.getDomain() + " - " + readApps.getStatus()));
//			
//			List<Attribute> readAttribute2 = attributeRepository.findAll();
//			readAttribute2.forEach(readAttributes -> System.out.println("Attribute - " + readAttributes.getAttributeId() + " - " + readAttributes.getLabel()));
//			
//			List<TableBoolean> readBoolean2 = booleanRepository.findAll();
//			readBoolean2.forEach(readBooleans -> System.out.println("Boolean - " + readBooleans.getBooleanId() + " - " + readBooleans.getValueId() + " - " + readBooleans.getValue()));
//			
//			List<Customer> readCustomer2 = customerRepository.findAll();
//			readCustomer2.forEach(readCustomers -> System.out.println("Customer - " + readCustomers.getCustomerId() + " - " + readCustomers.getCustomerName() + " - " + readCustomers.getCustomerPhone() + " - " + readCustomers.getStatus()));
//		
//			List<TableDate> readTableDate2 = dateRepository.findAll();
//			readTableDate2.forEach(readTableDates -> System.out.println("Date - " + readTableDates.getDateId() + " - " + readTableDates.getValueId()));
//			
//			List<Element> readElement2 = elementRepository.findAll();
//			readElement2.forEach(readElements -> System.out.println("Element - " + readElements.getElementId() + " - " + readElements.getName()));
//			
//			List<TableNumber> readNumber2 = numberRepository.findAll();
//			readNumber2.forEach(readNumbers -> System.out.println("Number - " + readNumbers.getNumberId() + " - " + readNumbers.getValueId() + " - " + readNumbers.getValue()));
//			
//			List<TableString> readString2 = stringRepository.findAll();
//			readString2.forEach(readStrings -> System.out.println("String - " + readStrings.getStringId() + " - " + readStrings.getValueId() + " - " + readStrings.getValue()));
//			
//			List<Tables> readTables2 = tablesRepository.findAll();
//			readTables2.forEach(readTable -> System.out.println("Tables - " + readTable.getIdTables() + " - " + readTable.getTableName()));
//			
////			Delete
//			valueRepository.deleteAll();
//			appRepository.deleteAll();
//			attributeRepository.deleteAll();
//			booleanRepository.deleteAll();
//			customerRepository.deleteAll();
//			dateRepository.deleteAll();
//			elementRepository.deleteAll();
//			numberRepository.deleteAll();
//			stringRepository.deleteAll();
//			tablesRepository.deleteAll();
//			
//			System.out.println("Data delete successfull");
//	}
}
