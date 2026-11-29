package scratch.coding.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scratch.coding.dto.AppDTO;
import scratch.coding.entities.App;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.AppRepository;
import scratch.coding.repository.CustomerRepository;

@Service
public class AppService {

	@Autowired
	private AppRepository appRepository;

	@Autowired
	private CustomerRepository customerRepository;

	@Autowired
	private PageService pageService;

	@Autowired
	private ValueService valueService;

	public App insertApp(App app) {
		return appRepository.save(app);
	}

	public App updateApp(App app) {
		return appRepository.save(app);
	}

	public List<App> findAll() {
		return appRepository.findAll();
	}

	public App findById(Long id) {
		return appRepository.findById(id).orElseThrow(() -> new NotFoundException("App", id));
	}

	@Transactional
	public App create(AppDTO dto) {
		App app = new App();
		apply(dto, app);
		return appRepository.save(app);
	}

	@Transactional
	public App update(Long id, AppDTO dto) {
		App app = findById(id);
		apply(dto, app);
		return appRepository.save(app);
	}

	@Transactional
	public void delete(Long id) {
		App app = findById(id);
		pageService.clear(app);
		valueService.deleteForEntities("app", List.of(id));
		appRepository.delete(app);
	}

	private void apply(AppDTO dto, App app) {
		if (dto.getDomain() == null || dto.getDomain().isBlank()) {
			throw new IllegalArgumentException("domain is required (it is how a page is found)");
		}
		app.setTitle(dto.getTitle());
		app.setDomain(dto.getDomain().trim());
		app.setStatus(dto.getStatus());
		Long customerId = dto.getCustomerId();
		app.setCustomer(customerId == null ? null
				: customerRepository.findById(customerId)
						.orElseThrow(() -> new NotFoundException("Customer", customerId)));
	}
}
