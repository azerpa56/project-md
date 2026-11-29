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

import scratch.coding.entities.Tables;
import scratch.coding.service.TablesService;

@RestController
@RequestMapping("/api/tables")
public class TablesController {

	@Autowired
	private TablesService service;

	@GetMapping
	public List<Tables> findAll() {
		return service.findAll();
	}

	@GetMapping("/{id}")
	public Tables findById(@PathVariable Long id) {
		return service.findById(id);
	}

	@PostMapping
	public ResponseEntity<Tables> create(@RequestBody Tables body) {
		Tables created = service.create(body);
		return ResponseEntity.created(URI.create("/api/tables/" + created.getTablesId())).body(created);
	}

	@PutMapping("/{id}")
	public Tables update(@PathVariable Long id, @RequestBody Tables body) {
		return service.update(id, body);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		service.delete(id);
		return ResponseEntity.noContent().build();
	}
}
