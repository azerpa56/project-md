package scratch.coding.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scratch.coding.dto.PageDTO;
import scratch.coding.service.PageService;

/**
 * Pages built from the EAV model, addressed by the app's domain.
 * GET returns 404 when no app has that domain (the frontend then offers to create it).
 */
@RestController
@RequestMapping("/api/pages")
public class PageController {

	@Autowired
	private PageService pageService;

	@GetMapping("/{domain}")
	public PageDTO build(@PathVariable String domain) {
		return pageService.build(domain);
	}

	/** Replaces the app's whole page with the given JSON (same shape GET returns). */
	@PutMapping("/{domain}")
	public PageDTO replace(@PathVariable String domain, @RequestBody PageDTO page) {
		return pageService.replace(domain, page);
	}
}
