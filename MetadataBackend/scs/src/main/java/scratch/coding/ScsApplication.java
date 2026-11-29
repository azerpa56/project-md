package scratch.coding;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import jakarta.annotation.PostConstruct;
import scratch.coding.dao.service.AttributeService;
import scratch.coding.dao.service.CustomerService;
import scratch.coding.dao.service.DataTypeService;
import scratch.coding.dao.service.ElementService;
import scratch.coding.dao.service.TablesService;
import scratch.coding.entities.Attribute;
import scratch.coding.entities.Customer;
import scratch.coding.entities.DataTypeTable;
import scratch.coding.entities.Element;
import scratch.coding.entities.TABLE_TABLE;

@SpringBootApplication
public class ScsApplication {

	@Autowired
	private TablesService tableService;
	@Autowired
	private AttributeService attributeService;
	@Autowired
	private CustomerService customerService;
	@Autowired
	private ElementService elementService;
	@Autowired
	private DataTypeService dataTypeService;
	
	public static void main(String[] args) {
		SpringApplication.run(ScsApplication.class, args);
	}
	
//	@PostConstruct
	public void n() {
		
	}
	@PostConstruct
	public void f() {
		// List ELEMENTS
		elementService.insertElement(new Element("div"));

		elementService.insertElement(new Element("a"));
		
		elementService.insertElement(new Element("button"));
		
		elementService.insertElement(new Element("section"));

		elementService.insertElement(new Element("article"));
		
		elementService.insertElement(new Element("footer"));
		
		elementService.insertElement(new Element("header"));

		elementService.insertElement(new Element("h1"));
		
		elementService.insertElement(new Element("h2"));
		
		elementService.insertElement(new Element("h3"));

		elementService.insertElement(new Element("h4"));
		
		elementService.insertElement(new Element("h5"));
		
		elementService.insertElement(new Element("h6"));

		elementService.insertElement(new Element("li"));
		
		elementService.insertElement(new Element("ol"));
		
		elementService.insertElement(new Element("p"));

		elementService.insertElement(new Element("ul"));
		
		elementService.insertElement(new Element("br"));
		
		elementService.insertElement(new Element("audio"));

		elementService.insertElement(new Element("img"));
		
		elementService.insertElement(new Element("video"));
		
		elementService.insertElement(new Element("form"));

		elementService.insertElement(new Element("input"));
		
		elementService.insertElement(new Element("label"));
		
		elementService.insertElement(new Element("select"));

		elementService.insertElement(new Element("textarea"));

		// TABLES
		
		tableService.insertTables(new TABLE_TABLE("app_table"));
		
		tableService.insertTables(new TABLE_TABLE("customer_table"));
		
		tableService.insertTables(new TABLE_TABLE("element_table"));

		//DATATYPE TABLES
		
		dataTypeService.insertDataType(new DataTypeTable("string_table"));

		dataTypeService.insertDataType(new DataTypeTable("number_table"));

		dataTypeService.insertDataType(new DataTypeTable("date_table"));

		dataTypeService.insertDataType(new DataTypeTable("boolean_table"));

		dataTypeService.insertDataType(new DataTypeTable("clob_table"));

		// LIST ATTRIBUTES
		
		attributeService.insertAttribute(new Attribute("age"));
		
		attributeService.insertAttribute(new Attribute("dob"));
		
		attributeService.insertAttribute(new Attribute("active"));
		
		attributeService.insertAttribute(new Attribute("action"));
		
		attributeService.insertAttribute(new Attribute("alt"));
		
		attributeService.insertAttribute(new Attribute("autocomplet"));
		
		attributeService.insertAttribute(new Attribute("autofocus"));
		
		attributeService.insertAttribute(new Attribute("autoplay"));
		
		attributeService.insertAttribute(new Attribute("autosave"));
		
		attributeService.insertAttribute(new Attribute("checked"));
		
		attributeService.insertAttribute(new Attribute("class"));
		
		attributeService.insertAttribute(new Attribute("controls"));
		
		attributeService.insertAttribute(new Attribute("download"));
		
		attributeService.insertAttribute(new Attribute("for"));
		
		attributeService.insertAttribute(new Attribute("form"));
		
		attributeService.insertAttribute(new Attribute("height"));
		
		attributeService.insertAttribute(new Attribute("href"));
		
		attributeService.insertAttribute(new Attribute("id"));
		
		attributeService.insertAttribute(new Attribute("lang"));
		
		attributeService.insertAttribute(new Attribute("list"));
		
		attributeService.insertAttribute(new Attribute("max"));
		
		attributeService.insertAttribute(new Attribute("maxlength"));
		
		attributeService.insertAttribute(new Attribute("media"));
		
		attributeService.insertAttribute(new Attribute("method"));
		
		attributeService.insertAttribute(new Attribute("min"));
		
		attributeService.insertAttribute(new Attribute("multiple"));
		
		attributeService.insertAttribute(new Attribute("muted"));
		
		attributeService.insertAttribute(new Attribute("name"));
		
		attributeService.insertAttribute(new Attribute("novalidate"));
		
		attributeService.insertAttribute(new Attribute("parent"));
		
		attributeService.insertAttribute(new Attribute("placeholder"));
		
		attributeService.insertAttribute(new Attribute("poster"));
		
		attributeService.insertAttribute(new Attribute("preload"));
		
		attributeService.insertAttribute(new Attribute("readonly"));
		
		attributeService.insertAttribute(new Attribute("rel"));
		
		attributeService.insertAttribute(new Attribute("required"));
		
		attributeService.insertAttribute(new Attribute("reversed"));
		
		attributeService.insertAttribute(new Attribute("shape"));
		
		attributeService.insertAttribute(new Attribute("size"));
		
		attributeService.insertAttribute(new Attribute("sizes"));
		
		attributeService.insertAttribute(new Attribute("src"));
		
		attributeService.insertAttribute(new Attribute("srcset"));
		
		attributeService.insertAttribute(new Attribute("step"));
		
		attributeService.insertAttribute(new Attribute("start"));
		
		attributeService.insertAttribute(new Attribute("style"));
		
		attributeService.insertAttribute(new Attribute("tittle"));
		
		attributeService.insertAttribute(new Attribute("type"));
		
		attributeService.insertAttribute(new Attribute("usemap"));
		
		attributeService.insertAttribute(new Attribute("value"));
		
		attributeService.insertAttribute(new Attribute("width"));
		
		attributeService.insertAttribute(new Attribute("innerText"));
		
		attributeService.insertAttribute(new Attribute("function"));

		// CUSTOMERS
				
		customerService.insertCustomer(new Customer("ALEJANDRO", "555555555", true, "azerpa56@gmail.com", "123456"));
		
		customerService.insertCustomer(new Customer("FERNANDO", "333333333", true, "fernando@gmail.com", "123456"));
		
		customerService.insertCustomer(new Customer("MARAINA", "999999999", true, "mariana56@gmail.com", "123456"));
		
		
	}

}
