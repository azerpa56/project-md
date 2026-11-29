package scratch.coding.controllers;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import scratch.coding.dto.PageDTO;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.service.PageService;

@WebMvcTest(PageController.class)
class PageControllerTest {

	@Autowired
	private MockMvc mvc;

	@MockBean
	private PageService pageService;

	private static PageDTO page() {
		return new PageDTO("1", "Shop", "www.shop.com", List.of(new PageDTO.Section("header", List.of(
				new PageDTO.Node("7", "img", List.of(), List.of(new PageDTO.Attr("src", "./logo.png")))))));
	}

	@Test
	void returnsPageInFrontendFormat() throws Exception {
		when(pageService.build("www.shop.com")).thenReturn(page());

		mvc.perform(get("/api/pages/www.shop.com")) // dots in the domain must not be cut off
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.app_name").value("Shop"))
				.andExpect(jsonPath("$.sections[0].section_name").value("header"))
				.andExpect(jsonPath("$.sections[0].elements[0].element_name").value("img"))
				.andExpect(jsonPath("$.sections[0].elements[0].element_children").isArray())
				.andExpect(jsonPath("$.sections[0].elements[0].attributes[0].attribute_name").value("src"))
				.andExpect(jsonPath("$.sections[0].elements[0].attributes[0].attribute_value").value("./logo.png"));
	}

	@Test
	void unknownDomainIs404() throws Exception {
		when(pageService.build("doctor")).thenThrow(new NotFoundException("App", "doctor"));
		mvc.perform(get("/api/pages/doctor"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.error").value("App 'doctor' not found"));
	}

	@Test
	void replacesPage() throws Exception {
		when(pageService.replace(eq("shop"), any(PageDTO.class))).thenReturn(page());
		mvc.perform(put("/api/pages/shop").contentType(MediaType.APPLICATION_JSON)
				.content("{\"sections\":[{\"section_name\":\"header\",\"elements\":[{\"element_name\":\"img\"}]}]}"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.app_id").value("1"));
	}
}
