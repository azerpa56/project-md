package scratch.coding.controllers;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scratch.coding.dao.service.AppService;
import scratch.coding.dao.service.ValueService;
import scratch.coding.entities.App;
import scratch.coding.entities.BooleanTable;
import scratch.coding.entities.ClobTable;
import scratch.coding.entities.DateTable;
import scratch.coding.entities.Element;
import scratch.coding.entities.NumberTable;
import scratch.coding.entities.StringTable;
import scratch.coding.entities.Value;
import scratch.coding.masterTable.dao.services.MasterElementService;
import scratch.coding.masterTable.models.MasterAttribute;
import scratch.coding.masterTable.models.MasterElement;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/master")
public class MasterController {

	@Autowired
	private AppService appService;

	@Autowired
	private ValueService valueService;
	
	@Autowired
	private MasterElementService mastarElementService;

//	Saved Data App in MasterTable
	@GetMapping("/values/{domain}")
	public <T> ResponseEntity<T> mapValues(@PathVariable("domain") String domain) {
		App app = appService.readDataApp(domain);
		valueService.setValues(app.getValues());
		System.out.println("****app " +app.getValues());
		//object_id is to identify whether it is the same object
		
		Map<String, MasterElement> mapMasters = new HashMap<String, MasterElement>();
		for (Value<T> value : app.getValues()) {
			System.out.println("***** ");
			if (value.getTable() instanceof Element) {
				MasterElement master = null;
				
				if(mapMasters.get(value.getObjectId())==null ) {
					master = new MasterElement();
					master.setAttributes(new ArrayList<>());
					master.setMasterElementPK(Long.parseLong(value.getObjectId()), app.getAppId());
					Element el = (Element)value.getTable();
					master.setElementName(el.getName());
					addAttributeToMaster(value, master);
					mapMasters.put(value.getObjectId(), master);					
				} else {
					master = mapMasters.get(value.getObjectId());
					addAttributeToMaster(value, master);
				}
			}
			
		}
		for(Map.Entry<String, MasterElement>  entry : mapMasters.entrySet()) {
			System.out.println("******** masterss "+entry.getValue());
			mastarElementService.insertMasterElement(entry.getValue());
		}
		return (ResponseEntity<T>) ResponseEntity.ok("done");
	}

//	Add Attributes in MasterAttribute and identify parent
	private <T> void addAttributeToMaster(Value<T> value, MasterElement master) {
		if(value.getAttribute().getLabel().equals("parent")) {
			System.out.println("********* parent id "+ value);
			NumberTable numValue = (NumberTable)value.getValue();
			master.setParentId(numValue.getValue().longValue());
		} else {
			if(value.getValue() instanceof StringTable) {	
				StringTable str = (StringTable)value.getValue();
				master.getAttributes().add(new MasterAttribute(value.getAttribute().getLabel(), str.getValue()));
			} else if(value.getValue() instanceof NumberTable) {	
				NumberTable num = (NumberTable)value.getValue();
				master.getAttributes().add(new MasterAttribute(value.getAttribute().getLabel(), num.getValue().toString()));
			} else if(value.getValue() instanceof BooleanTable) {	
				BooleanTable bool = (BooleanTable)value.getValue();
				master.getAttributes().add(new MasterAttribute(value.getAttribute().getLabel(), bool.getValue().toString()));
			} else if(value.getValue() instanceof DateTable) {	
				DateTable date = (DateTable)value.getValue();
				master.getAttributes().add(new MasterAttribute(value.getAttribute().getLabel(), date.getValue().toString()));
			} else if(value.getValue() instanceof ClobTable) {	
				ClobTable clob = (ClobTable)value.getValue();
				master.getAttributes().add(new MasterAttribute(value.getAttribute().getLabel(), clob.getValue()));
			}
			
		}
	}
	
//	JSON for renderizen
	@GetMapping("/{domain}")
	public ResponseEntity<Map<String, Object>> getAppWithDomain(@PathVariable("domain") String domain) {
		
		System.out.println("domain " + domain);
	    App app = appService.readDataApp(domain);
	    List<MasterElement> masterElements = mastarElementService.readMasterElement(app.getAppId());

	    System.out.println("domain " + domain + " appid " + app.getAppId() + " masterElements " + masterElements.size());
	    // Sort masterElements by elementId in ascending order
	    masterElements.sort(Comparator.comparingLong(masterElement -> masterElement.getMasterElementPK().getElementId()));


	    // Map for element_id
	    Map<Long, Map<String, Object>> elementsMap = new HashMap<>();
	    List<Map<String, Object>> rootElementsList = new ArrayList<>();

	    // Create Structured element
	    for (MasterElement masterElement : masterElements) {
	        Map<String, Object> masterElementMap = new HashMap<>();
	        masterElementMap.put("element_id", masterElement.getMasterElementPK().getElementId());
	        masterElementMap.put("element_name", masterElement.getElementName());
	        masterElementMap.put("attributes", masterElement.getAttributes());
	        masterElementMap.put("element_children", new ArrayList<Map<String, Object>>());
	        elementsMap.put(masterElement.getMasterElementPK().getElementId(), masterElementMap);
	    }

	    // Add element children
	    for (MasterElement masterElement : masterElements) {
	        Map<String, Object> masterElementMap = elementsMap.get(masterElement.getMasterElementPK().getElementId());
	        if (masterElement.getParentId() != null) {
	            Map<String, Object> parentElementMap = elementsMap.get(masterElement.getParentId());
	            List<Map<String, Object>> children = (List<Map<String, Object>>) parentElementMap.get("element_children");
	            children.add(masterElementMap);
	        } else {
	            rootElementsList.add(masterElementMap);
	        }
	    }

	    // Show Data App with Elements Page
	    Map<String, Object> response = new HashMap<>();
	    response.put("app_domain", app.getDomain());
	    response.put("app_title", app.getTittle());
	    response.put("app_status", app.getStatus());
	    response.put("customer_name", app.getCustomer().getName());
	    response.put("sections", rootElementsList);

	    return ResponseEntity.ok(response);
	}
}
