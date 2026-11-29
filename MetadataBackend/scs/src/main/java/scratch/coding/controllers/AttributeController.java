package scratch.coding.controllers;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scratch.coding.dao.service.AttributeService;
import scratch.coding.entities.Attribute;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/attribute")
public class AttributeController {

	@Autowired
	private AttributeService attributeService;
	
	@PostMapping("/create")
	public ResponseEntity<String> createAttribute(@RequestBody Attribute attribute) {
		try {
			return ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(new JSONObject(attributeService.insertAttribute(attribute)).toString());
			
			} catch (Exception e) {
				return ResponseEntity
						.status(HttpStatus.INTERNAL_SERVER_ERROR)
						.contentType(MediaType.TEXT_HTML)
						.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			}
	}
	
	@SuppressWarnings("unchecked")
	@GetMapping("/{id}")
	public <T>ResponseEntity<T> getAttribute(@PathVariable("id") Long id){
		try {
			return (ResponseEntity<T>)
					ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(attributeService.readAttribute(id));
			
		} catch(Exception e) {
			return (ResponseEntity<T>) ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			
		}
	}
	
	@SuppressWarnings("unchecked")
	@GetMapping("/get")
	public <T>ResponseEntity<T> getAllAttributes(){
		try {
			return (ResponseEntity<T>)
					ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(attributeService.getAllAttributes());
			
		} catch(Exception e) {
			return (ResponseEntity<T>) ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			
		}
	}
	
}
