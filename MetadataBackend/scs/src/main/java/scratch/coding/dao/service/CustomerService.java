package scratch.coding.dao.service;


import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.persistence.EntityNotFoundException;
import scratch.coding.dao.repository.CustomerRepository;
import scratch.coding.entities.App;
import scratch.coding.entities.Customer;

@Service
public class CustomerService {
	
	@Autowired
	private CustomerRepository customerRepository;

	public Customer insertCustomer(Customer customer) {
		if (customer.getName() != null && customer.getPhone() != null && customer.getStatus() != null) {
			return customerRepository.save(customer);
		}else{
			throw new EntityNotFoundException("No value can be null");
		}		
	}
	
	public Customer readDataCustomer(Long id) {
		return customerRepository.getCustomerId(id);
	}
	
	public List<Customer> readCustomer() {
		return customerRepository.findAll();
	}
	
    public Optional<Customer> getCustomerById(Long id) {
        return customerRepository.findById(id);
    }
    


    public Customer updateCustomer(Long id, Customer customer) {
        Optional<Customer> existingCustomer = customerRepository.findById(id);

        if (existingCustomer.isPresent()) {
            Customer customerToUpdate = existingCustomer.get();

            customerToUpdate.setName(customer.getName());
            customerToUpdate.setPhone(customer.getPhone());
            customerToUpdate.setStatus(customer.getStatus());

            return customerRepository.save(customerToUpdate);
        } else {
            throw new EntityNotFoundException("Customer not found with id: " + id);
        }
    }


    public Customer updateCustomerShort(Customer customer) {
        if (customer.getCustomerId() == null) {
            throw new IllegalArgumentException("Customer ID cannot be null for update");
        }
        Optional<Customer> existingCustomer = customerRepository.findById(customer.getCustomerId());
        if (!existingCustomer.isPresent()) {
            throw new EntityNotFoundException("Customer not found with id: " + customer.getCustomerId());
        }

        return customerRepository.save(customer);
    }

	public Customer searchCustomerEmail(String email) {
		return customerRepository.getCustomerEmail(email);
	}

}
