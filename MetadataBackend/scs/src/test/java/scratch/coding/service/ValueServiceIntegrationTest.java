package scratch.coding.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;

import scratch.coding.dto.AppDTO;
import scratch.coding.dto.ValueDTO;
import scratch.coding.entities.Attribute;
import scratch.coding.entities.Customer;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.AttributeRepository;
import scratch.coding.repository.BooleanRepository;
import scratch.coding.repository.CustomerRepository;
import scratch.coding.repository.NumberRepository;
import scratch.coding.repository.StringRepository;
import scratch.coding.support.H2JpaTest;

@H2JpaTest
class ValueServiceIntegrationTest {

	@Autowired
	private ValueService valueService;
	@Autowired
	private AppService appService;
	@Autowired
	private CustomerService customerService;
	@Autowired
	private CustomerRepository customerRepository;
	@Autowired
	private AttributeRepository attributeRepository;
	@Autowired
	private StringRepository stringRepository;
	@Autowired
	private NumberRepository numberRepository;
	@Autowired
	private BooleanRepository booleanRepository;

	private ValueDTO value(String type, Object data, Long attributeId, Long tablesId, Long entityId) {
		ValueDTO dto = new ValueDTO();
		dto.setDataType(type);
		dto.setValue(data);
		dto.setAttributeId(attributeId);
		dto.setTablesId(tablesId);
		dto.setEntityId(entityId);
		return dto;
	}

	private Long newApp(String domain) {
		AppDTO dto = new AppDTO();
		dto.setTitle("Shop");
		dto.setDomain(domain);
		return appService.create(dto).getAppId();
	}

	@Test
	void storesEachValueInItsTypedTableAndReadsItBack() {
		Long appId = newApp("shop");
		Long appTable = valueService.table("app").getTablesId();
		Attribute attr = new Attribute();
		attr.setLabel("theme");
		Long attrId = attributeRepository.save(attr).getAttributeId();

		ValueDTO created = valueService.create(value("string", "dark", attrId, appTable, appId));
		assertEquals("dark", valueService.findById(created.getId()).getValue());
		assertEquals(appId, created.getEntityId());
		assertEquals(1, stringRepository.count());

		// Changing the type moves the data to the other typed table
		valueService.update(created.getId(), value("number", 15.5, attrId, appTable, appId));
		assertEquals(15.5, valueService.findById(created.getId()).getValue());
		assertEquals(0, stringRepository.count());
		assertEquals(1, numberRepository.count());

		valueService.create(value("boolean", true, null, null, null));
		assertEquals(2, valueService.findAll().size());
		assertEquals(1, booleanRepository.count());

		valueService.delete(created.getId());
		assertEquals(0, numberRepository.count());
		assertThrows(NotFoundException.class, () -> valueService.findById(created.getId()));
	}

	@Test
	void rejectsUnknownReferences() {
		assertThrows(NotFoundException.class, () -> valueService.create(value("string", "x", 999L, null, null)));
		// entityId has no FK, so the service checks it against the table it names
		Long elementTable = valueService.table("element").getTablesId();
		assertThrows(NotFoundException.class,
				() -> valueService.create(value("string", "x", null, elementTable, 999L)));
		AppDTO appDto = new AppDTO();
		appDto.setDomain("x");
		appDto.setCustomerId(999L);
		assertThrows(NotFoundException.class, () -> appService.create(appDto));
	}

	@Test
	void appNeedsAUniqueDomain() {
		assertThrows(IllegalArgumentException.class, () -> appService.create(new AppDTO()));
		newApp("shop");
		assertThrows(DataIntegrityViolationException.class, () -> {
			newApp("shop");
			customerRepository.flush();
		});
	}

	@Test
	void cannotDeleteCustomerThatStillHasApps() {
		Customer customer = new Customer();
		customer.setCustomerName("Ana");
		Long customerId = customerRepository.save(customer).getCustomerId();
		AppDTO appDto = new AppDTO();
		appDto.setDomain("ana");
		appDto.setCustomerId(customerId);
		appService.create(appDto);

		// The FK on app.CustomerId blocks the delete; the API maps this to 409 Conflict
		assertThrows(DataIntegrityViolationException.class, () -> {
			customerService.delete(customerId);
			customerRepository.flush();
		});
	}
}
