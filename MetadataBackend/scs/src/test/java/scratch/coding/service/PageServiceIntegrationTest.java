package scratch.coding.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.InputStream;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;

import scratch.coding.dto.AppDTO;
import scratch.coding.dto.PageDTO;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.ElementRepository;
import scratch.coding.repository.StringRepository;
import scratch.coding.repository.ValueRepository;
import scratch.coding.support.H2JpaTest;

@H2JpaTest
class PageServiceIntegrationTest {

	private final ObjectMapper mapper = new ObjectMapper();

	@Autowired
	private PageService pageService;
	@Autowired
	private AppService appService;
	@Autowired
	private ElementRepository elementRepository;
	@Autowired
	private ValueRepository valueRepository;
	@Autowired
	private StringRepository stringRepository;

	private Long newApp(String domain, String title) {
		AppDTO dto = new AppDTO();
		dto.setTitle(title);
		dto.setDomain(domain);
		return appService.create(dto).getAppId();
	}

	private PageDTO samplePage() throws Exception {
		try (InputStream in = getClass().getResourceAsStream("/pages/shop.json")) {
			return mapper.readValue(in, PageDTO.class);
		}
	}

	/** Drops generated ids (and the domain, which the sample file does not have) before comparing. */
	private JsonNode withoutIds(Object page) {
		JsonNode tree = mapper.valueToTree(page);
		((ObjectNode) tree).remove(List.of("app_id", "app_name", "domain"));
		tree.findParents("element_id").forEach(n -> ((ObjectNode) n).remove("element_id"));
		// The sample omits some empty lists; the builder always returns []
		tree.findParents("element_name").forEach(n -> {
			for (String list : List.of("element_children", "attributes")) {
				if (n.path(list).isNull() || n.path(list).isMissingNode()) {
					((ObjectNode) n).putArray(list);
				}
			}
		});
		return tree;
	}

	@Test
	void unknownDomainIs404() {
		assertThrows(NotFoundException.class, () -> pageService.build("nope"));
	}

	@Test
	void newAppHasABlankTemplate() {
		Long appId = newApp("doctor", "Doctor");
		PageDTO page = pageService.build("doctor");
		assertEquals(String.valueOf(appId), page.appId());
		assertEquals("Doctor", page.appName());
		assertTrue(page.sections().isEmpty());
	}

	@Test
	void storesSamplePageInEavAndRebuildsTheSameJson() throws Exception {
		newApp("shop", "Shop");
		PageDTO input = samplePage();

		pageService.replace("shop", input);
		PageDTO rebuilt = pageService.build("shop");

		assertEquals(withoutIds(input), withoutIds(rebuilt));
		assertEquals("Shop", rebuilt.appName());
		assertEquals(List.of("header", "home", "footer"),
				rebuilt.sections().stream().map(PageDTO.Section::sectionName).toList());
		assertEquals(9, elementRepository.count()); // 9 elements in the sample
		assertTrue(valueRepository.count() > 0);
	}

	@Test
	void replacingAPageRemovesTheOldOne() throws Exception {
		newApp("shop", "Shop");
		pageService.replace("shop", samplePage());

		PageDTO small = new PageDTO(null, null, null, List.of(new PageDTO.Section("main", List.of(
				new PageDTO.Node(null, "p", List.of(), List.of(
						new PageDTO.Attr("innerText", "Hola"),
						new PageDTO.Attr("width", 500),
						new PageDTO.Attr("hidden", false)))))));
		PageDTO rebuilt = pageService.replace("shop", small);

		assertEquals(1, elementRepository.count());
		assertEquals(3, valueRepository.count());
		assertEquals(1, stringRepository.count());
		List<PageDTO.Attr> attrs = rebuilt.sections().get(0).elements().get(0).attributes();
		assertEquals("Hola", attrs.get(0).value());
		assertEquals(500L, attrs.get(1).value()); // stored as number, shown without ".0"
		assertEquals(false, attrs.get(2).value());
	}

	@Test
	void deletingAnAppDeletesItsPage() throws Exception {
		Long appId = newApp("shop", "Shop");
		pageService.replace("shop", samplePage());

		appService.delete(appId);

		assertEquals(0, elementRepository.count());
		assertEquals(0, valueRepository.count());
		assertEquals(0, stringRepository.count());
	}
}
