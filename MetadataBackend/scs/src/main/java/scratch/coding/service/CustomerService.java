package scratch.coding.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scratch.coding.entities.Customer;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.CustomerRepository;

@Service
public class CustomerService {

	@Autowired
	private CustomerRepository repository;

	@Autowired
	private ValueService valueService;

	public Customer insertCustomer(Customer entity) {
		return repository.save(entity);
	}

	public Customer updateCustomer(Customer entity) {
		return repository.save(entity);
	}

	public List<Customer> findAll() {
		return repository.findAll();
	}

	public Customer findById(Long id) {
		return repository.findById(id).orElseThrow(() -> new NotFoundException("Customer", id));
	}

	@Transactional
	public Customer create(Customer entity) {
		entity.setCustomerId(null);
		return repository.save(entity);
	}

	@Transactional
	public Customer update(Long id, Customer changes) {
		Customer entity = findById(id);
		entity.setCustomerName(changes.getCustomerName());
		entity.setCustomerPhone(changes.getCustomerPhone());
		entity.setStatus(changes.getStatus());
		return repository.save(entity);
	}

	@Transactional
	public void delete(Long id) {
		Customer customer = findById(id);
		valueService.deleteForEntities("customer", List.of(id));
		repository.delete(customer);
	}
}
