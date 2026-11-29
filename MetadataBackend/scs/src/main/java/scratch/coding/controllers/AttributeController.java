package scratch.coding.controllers;

import java.net.URI;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scratch.coding.entities.Attribute;
import scratch.coding.service.AttributeService;

@RestController
@RequestMapping("/api/attributes")
public class AttributeController {

	@Autowired
	private AttributeService service;

	@GetMapping
	public List<Attribute> findAll() {
		return service.findAll();
	}

	@GetMapping("/{id}")
	public Attribute findById(@PathVariable Long id) {
		return service.findById(id);
	}

	@PostMapping
	public ResponseEntity<Attribute> create(@RequestBody Attribute body) {
		Attribute created = service.create(body);
		return ResponseEntity.created(URI.create("/api/attributes/" + created.getAttributeId())).body(created);
	}

	@PutMapping("/{id}")
	public Attribute update(@PathVariable Long id, @RequestBody Attribute body) {
		return service.update(id, body);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		service.delete(id);
		return ResponseEntity.noContent().build();
	}
}
