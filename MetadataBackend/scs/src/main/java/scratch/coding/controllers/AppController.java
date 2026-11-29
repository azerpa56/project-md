package scratch.coding.controllers;

import java.util.ArrayList;
import java.util.List;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scratch.coding.dao.service.AppService;
import scratch.coding.dao.service.ValueService;
import scratch.coding.entities.App;
import scratch.coding.entities.Customer;
import scratch.coding.entities.Value;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/app")
public class AppController {

	@Autowired
	private AppService appService;
	
	@Autowired
	private ValueService valueService;
	
//	Saved App with Value
	@PostMapping(value = "/create", consumes = MediaType.APPLICATION_JSON_VALUE)
	public ResponseEntity<String> create(@RequestBody App app){
		try {
			for(Value value:app.getValues()) {
				valueService.setValueWithDataType(value);
			}
			
			App insertApp = appService.insertApp(app);
		return ResponseEntity
				.status(HttpStatus.OK)
				.contentType(MediaType.APPLICATION_JSON)
				.body(new JSONObject(insertApp).toString());
		
		} catch (Exception e) {
			return ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
		}
		}
	
//	Show App with domain
	@SuppressWarnings("unchecked")
	@GetMapping("/{domain}")
	public <T>ResponseEntity<T> getAttribute(@PathVariable("domain") String domain){
		try {
			App app = appService.readDataApp(domain);
			valueService.setValues(app.getValues());
			return (ResponseEntity<T>)
					ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(app);
			
		} catch(Exception e) {
			return (ResponseEntity<T>) ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			
		}
	}
	
//	Show List App in DataBase
    @GetMapping("/get")
    public List<App> getAllCustomers() {
        return appService.getApps();
    }
    
//  Not Delete, search Data App
	@SuppressWarnings("unchecked")
	@GetMapping("/app-id/{app-id}")
	public App getAppWithId(@PathVariable("app-id") Long appId){
		
		return appService.searchApp(appId);
	}

//   Display applications belonging to a client
	@SuppressWarnings("unchecked")
	@GetMapping("/customer/{customer-id}")
	public List<App> getAppWithCustomer(@PathVariable("customer-id") Long customerId){
		
		return appService.searchCustomer(customerId);
	}
	
//	Update Data App
	@SuppressWarnings("unchecked")
	@PutMapping("/update")
	public <T>ResponseEntity<T> updateApp(@RequestBody App appChange) {
		for(Value value:appChange.getValues()) {
			System.out.println(value.toString());
			valueService.setValueWithDataType(value);
		}
		App appUpdate = appService.updateApp(appChange);
		return (ResponseEntity<T>) ResponseEntity.ok(appUpdate);
	}
}
