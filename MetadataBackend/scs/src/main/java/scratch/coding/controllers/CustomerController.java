package scratch.coding.controllers;

import java.util.List;
import java.util.Optional;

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

import jakarta.persistence.EntityNotFoundException;
import scratch.coding.dao.service.AppService;
import scratch.coding.dao.service.CustomerService;
import scratch.coding.dao.service.ValueService;
import scratch.coding.entities.App;
import scratch.coding.entities.Customer;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/customer")
public class CustomerController {

	@Autowired
	private CustomerService customerService;
	
	@Autowired
	private ValueService valueService;
	
	@PostMapping("/create")
	public ResponseEntity<String> create(@RequestBody Customer customer) {
		try {
			return ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(new JSONObject(customerService.insertCustomer(customer)).toString());
			
		} catch(Exception e) {
			return ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			
		}
	}
	
    @GetMapping("/get")
    public List<Customer> getAllCustomers() {
        return customerService.readCustomer();
    }
	
	@SuppressWarnings("unchecked")
	@GetMapping("/{id}")
	public <T>ResponseEntity<T> getCustomer(@PathVariable("id") Long id){
		try {
			
			Customer customer = customerService.readDataCustomer(id);
			return (ResponseEntity<T>)
					ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(customer);
			
		} catch(Exception e) {
			return (ResponseEntity<T>) ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			
		}
	}
	
	@SuppressWarnings("unchecked")
	@GetMapping("/getEmail/{email}")
	public <T>ResponseEntity<T> getCustomerWithEmail(@PathVariable("email") String email){
		try {
			
			Customer customer = customerService.searchCustomerEmail(email);
			return (ResponseEntity<T>)
					ResponseEntity
					.status(HttpStatus.OK)
					.contentType(MediaType.APPLICATION_JSON)
					.body(customer);
			
		} catch(Exception e) {
			return (ResponseEntity<T>) ResponseEntity
					.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.contentType(MediaType.TEXT_HTML)
					.body("<script>alert('someting went wrong\n'"+e.getMessage()+ ")</script>");
			
		}
	}
	
	@PutMapping("/update/{id}") // Usa PUT para actualizaciones
    public ResponseEntity<?> updateCustomer(@PathVariable("id") Long id, @RequestBody Customer customer) {
        try {
            Customer updatedCustomer = customerService.updateCustomer(id, customer); // Usa el método update del service

            return ResponseEntity.ok(updatedCustomer); // Devuelve el cliente actualizado con código 200 OK

        } catch (EntityNotFoundException e) {
            return ResponseEntity.notFound().build(); // Devuelve 404 si no se encuentra el cliente
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .contentType(MediaType.TEXT_HTML)
                    .body("<script>alert('Something went wrong\\n'" + e.getMessage() + ")</script>"); // Corrige error de escape
        }
    }
	
}
