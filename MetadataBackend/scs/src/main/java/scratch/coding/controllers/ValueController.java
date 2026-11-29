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

import scratch.coding.dto.ValueDTO;
import scratch.coding.service.ValueService;

@RestController
@RequestMapping("/api/values")
public class ValueController {

	@Autowired
	private ValueService valueService;

	@GetMapping
	public List<ValueDTO> findAll() {
		return valueService.findAll();
	}

	@GetMapping("/{id}")
	public ValueDTO findById(@PathVariable Long id) {
		return valueService.findById(id);
	}

	@PostMapping
	public ResponseEntity<ValueDTO> create(@RequestBody ValueDTO body) {
		ValueDTO created = valueService.create(body);
		return ResponseEntity.created(URI.create("/api/values/" + created.getId())).body(created);
	}

	@PutMapping("/{id}")
	public ValueDTO update(@PathVariable Long id, @RequestBody ValueDTO body) {
		return valueService.update(id, body);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		valueService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
