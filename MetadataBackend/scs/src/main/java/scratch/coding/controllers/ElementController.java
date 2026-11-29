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

import scratch.coding.dto.ElementDTO;
import scratch.coding.service.ElementService;

@RestController
@RequestMapping("/api/elements")
public class ElementController {

	@Autowired
	private ElementService service;

	@GetMapping
	public List<ElementDTO> findAll() {
		return service.findAll();
	}

	@GetMapping("/{id}")
	public ElementDTO findById(@PathVariable Long id) {
		return service.findById(id);
	}

	@PostMapping
	public ResponseEntity<ElementDTO> create(@RequestBody ElementDTO body) {
		ElementDTO created = service.create(body);
		return ResponseEntity.created(URI.create("/api/elements/" + created.elementId())).body(created);
	}

	@PutMapping("/{id}")
	public ElementDTO update(@PathVariable Long id, @RequestBody ElementDTO body) {
		return service.update(id, body);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		service.delete(id);
		return ResponseEntity.noContent().build();
	}
}
