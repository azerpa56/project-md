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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scratch.coding.dao.service.TablesService;
import scratch.coding.entities.Attribute;
import scratch.coding.entities.TABLE_TABLE;

import org.springframework.web.bind.annotation.RequestBody;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/tables")
public class TablesController {

	@Autowired
	private TablesService tablesService;
	
	@PostMapping("/create")
	public ResponseEntity<String> createTable(@RequestBody TABLE_TABLE tables) {
		try {
			return ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(new JSONObject(tablesService.insertTables(tables)).toString());
			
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
					.body(tablesService.readTables(id));
			
		} catch(Exception e) {
			return (ResponseEntity<T>) ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			
		}
	}
	
}
