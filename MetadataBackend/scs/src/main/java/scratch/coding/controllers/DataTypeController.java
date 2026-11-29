package scratch.coding.controllers;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scratch.coding.dao.service.BooleanService;
import scratch.coding.dao.service.DataTypeService;
import scratch.coding.dao.service.DateService;
import scratch.coding.dao.service.NumberService;
import scratch.coding.dao.service.StringService;
import scratch.coding.entities.BooleanTable;
import scratch.coding.entities.DataTypeTable;
import scratch.coding.entities.DateTable;
import scratch.coding.entities.NumberTable;
import scratch.coding.entities.StringTable;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/data-type")
public class DataTypeController {
	
	@Autowired
	private DataTypeService dataTypeService;
	
	@Autowired
	private BooleanService booleanService;
	
	@Autowired
	private DateService dateService;
	
	@Autowired
	private NumberService numberService;
	
	@Autowired
	private StringService stringService;
	
	@PostMapping("/create")
	public ResponseEntity<String> createDateType(@RequestBody DataTypeTable dataType) {
		try {
			return ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(new JSONObject(dataTypeService.insertDataType(dataType)).toString());
			
			} catch (Exception e) {
				return ResponseEntity
						.status(HttpStatus.INTERNAL_SERVER_ERROR)
						.contentType(MediaType.TEXT_HTML)
						.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			}
	}
	
	@PostMapping("/create/string")
	public ResponseEntity<String> createString(@RequestBody StringTable stringTable) {
		try {
			return ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(new JSONObject(stringService.insertString(stringTable)).toString());
			
			} catch (Exception e) {
				return ResponseEntity
						.status(HttpStatus.INTERNAL_SERVER_ERROR)
						.contentType(MediaType.TEXT_HTML)
						.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			}
	}
	
	@PostMapping("/create/number")
	public ResponseEntity<String> createNumber(@RequestBody NumberTable numberTable) {
		try {
			return ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(new JSONObject(numberService.insertNumber(numberTable)).toString());
			
			} catch (Exception e) {
				return ResponseEntity
						.status(HttpStatus.INTERNAL_SERVER_ERROR)
						.contentType(MediaType.TEXT_HTML)
						.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			}
	}
	
	@PostMapping("/create/boolean")
	public ResponseEntity<String> createBoolean(@RequestBody BooleanTable booleanTable) {
		try {
			return ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(new JSONObject(booleanService.insertBoolean(booleanTable)).toString());
			
			} catch (Exception e) {
				return ResponseEntity
						.status(HttpStatus.INTERNAL_SERVER_ERROR)
						.contentType(MediaType.TEXT_HTML)
						.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			}
	}
	
	@PostMapping("/create/date")
	public ResponseEntity<String> createDate(@RequestBody DateTable dateTable) {
		try {
			return ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(new JSONObject(dateService.insertDate(dateTable)).toString());
			
			} catch (Exception e) {
				return ResponseEntity
						.status(HttpStatus.INTERNAL_SERVER_ERROR)
						.contentType(MediaType.TEXT_HTML)
						.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			}
	}
	
	@SuppressWarnings("unchecked")
	@GetMapping("/get")
	public <T>ResponseEntity<T> getAllDataTypeTable(){
		try {
			return (ResponseEntity<T>)
					ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(dataTypeService.getAllDataTypeTable());
			
		} catch(Exception e) {
			return (ResponseEntity<T>) ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			
		}
	}
}
