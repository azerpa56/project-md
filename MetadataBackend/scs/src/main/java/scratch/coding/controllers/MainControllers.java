package scratch.coding.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import scratch.coding.dao.service.AppService;
import scratch.coding.dao.service.ValueService;
import scratch.coding.entities.App;
import scratch.coding.models.Metadata;
import scratch.coding.models.RelationValue;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class MainControllers {
	
	@Autowired
	private ValueService valueService;
	
	@Autowired
	private AppService appService;
	
	
	@GetMapping("/{domain}")
	public Metadata get(@PathVariable String domain){
		System.out.println(domain);
		return new Metadata(valueService.getValuesByAppDomain(domain));
//		return new Metadata(valueService.getCompletValues());
	}
	
	@PutMapping("/{domain}")
	public ResponseEntity<App> updateDomainApp(@PathVariable String domain, @RequestBody App appChange) {
		App appUpdate = appService.updateApp(appChange);	
		appUpdate.setStatus(appChange.getStatus());
		return ResponseEntity.ok(appUpdate);
	}
}
