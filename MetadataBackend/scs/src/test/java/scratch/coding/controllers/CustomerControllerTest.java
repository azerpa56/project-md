package scratch.coding.controllers;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import scratch.coding.entities.App;
import scratch.coding.entities.Customer;
import scratch.coding.service.CustomerService;

@WebMvcTest(CustomerController.class)
class CustomerControllerTest {

	@Autowired
	private MockMvc mvc;

	@MockBean
	private CustomerService customerService;

	@Test
	void serializesCustomerWithoutRecursingIntoApps() throws Exception {
		Customer c = new Customer();
		c.setCustomerId(1L);
		c.setCustomerName("Ana");
		App app = new App();
		app.setCustomer(c); // back-reference that used to cause infinite JSON recursion
		c.setApp(List.of(app));
		when(customerService.findById(1L)).thenReturn(c);

		mvc.perform(get("/api/customers/1"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.customerName").value("Ana"))
				.andExpect(jsonPath("$.app").doesNotExist());
	}

	@Test
	void createsCustomer() throws Exception {
		Customer saved = new Customer();
		saved.setCustomerId(3L);
		saved.setCustomerName("Ana");
		when(customerService.create(any(Customer.class))).thenReturn(saved);

		mvc.perform(post("/api/customers").contentType(MediaType.APPLICATION_JSON)
				.content("{\"customerName\":\"Ana\",\"customerPhone\":\"555\",\"status\":true}"))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.customerId").value(3));
	}
}
