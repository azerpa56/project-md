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

import scratch.coding.dto.AppDTO;
import scratch.coding.service.AppService;

@RestController
@RequestMapping("/api/apps")
public class AppController {

	@Autowired
	private AppService appService;

	@GetMapping
	public List<AppDTO> findAll() {
		return appService.findAll().stream().map(AppDTO::from).toList();
	}

	@GetMapping("/{id}")
	public AppDTO findById(@PathVariable Long id) {
		return AppDTO.from(appService.findById(id));
	}

	@PostMapping
	public ResponseEntity<AppDTO> create(@RequestBody AppDTO body) {
		AppDTO created = AppDTO.from(appService.create(body));
		return ResponseEntity.created(URI.create("/api/apps/" + created.getAppId())).body(created);
	}

	@PutMapping("/{id}")
	public AppDTO update(@PathVariable Long id, @RequestBody AppDTO body) {
		return AppDTO.from(appService.update(id, body));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		appService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
