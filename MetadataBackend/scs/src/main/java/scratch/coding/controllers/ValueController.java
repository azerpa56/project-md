package scratch.coding.controllers;

import java.util.List;
import java.util.Set;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scratch.coding.dao.service.ValueService;
import scratch.coding.entities.App;
import scratch.coding.entities.Value;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/value")
public class ValueController {

	@Autowired
	private ValueService valueService;
	
//	@SuppressWarnings("unchecked")
//	@PostMapping("/create")
//	public <T>ResponseEntity<T> createValue(@RequestBody Value<T> value) {
//		System.out.println("\t\t"+value);
//		try {
//			return (ResponseEntity<T>) ResponseEntity
//					.status(HttpStatus.OK)
//					.contentType(MediaType.APPLICATION_JSON)
//					.body(valueService.createValue(value));
//			
//			} catch (Exception e) {
//				return (ResponseEntity<T>) ResponseEntity
//						.status(HttpStatus.INTERNAL_SERVER_ERROR)
//						.contentType(MediaType.TEXT_HTML)
//						.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
//			}
//	}
	
	@SuppressWarnings("unchecked")
	@PostMapping("/create-data")
	public <T>ResponseEntity<T> createValueData(@RequestBody Value<T> value) {
		System.out.println("\t\t"+value);
		try {
			return (ResponseEntity<T>) ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(valueService.insertValueAll(value));
			
			} catch (Exception e) {
				return (ResponseEntity<T>) ResponseEntity
						.status(HttpStatus.INTERNAL_SERVER_ERROR)
						.contentType(MediaType.TEXT_HTML)
						.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			}
	}
	
	@GetMapping("/get-list")
	public List<Value> getValues(){
		return valueService.getCompletValues();
	}
	
	@PutMapping("/{id}")
	public <T>ResponseEntity<T> updateValue(@PathVariable Long id, @RequestBody Value valueChange) {
		System.out.println(id);
		Value valueUpdate = valueService.updateValue(id, valueChange);
		return ResponseEntity.ok(valueChange);
	}
}
