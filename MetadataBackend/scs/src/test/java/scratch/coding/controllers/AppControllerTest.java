package scratch.coding.controllers;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import scratch.coding.dto.AppDTO;
import scratch.coding.entities.App;
import scratch.coding.entities.Customer;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.service.AppService;

@WebMvcTest(AppController.class)
class AppControllerTest {

	@Autowired
	private MockMvc mvc;

	@MockBean
	private AppService appService;

	private static App app(long id, Long customerId) {
		App app = new App();
		app.setAppId(id);
		app.setTitle("Shop");
		app.setDomain("www.shop.com");
		app.setStatus(true);
		if (customerId != null) {
			Customer c = new Customer();
			c.setCustomerId(customerId);
			app.setCustomer(c);
		}
		return app;
	}

	@Test
	void listsApps() throws Exception {
		when(appService.findAll()).thenReturn(List.of(app(1, 7L)));

		mvc.perform(get("/api/apps"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$[0].appId").value(1))
				.andExpect(jsonPath("$[0].title").value("Shop"))
				.andExpect(jsonPath("$[0].customerId").value(7));
	}

	@Test
	void returns404WhenAppMissing() throws Exception {
		when(appService.findById(99L)).thenThrow(new NotFoundException("App", 99L));

		mvc.perform(get("/api/apps/99"))
				.andExpect(status().isNotFound())
				.andExpect(jsonPath("$.error").value("App with id 99 not found"));
	}

	@Test
	void createsApp() throws Exception {
		when(appService.create(any(AppDTO.class))).thenReturn(app(5, null));

		mvc.perform(post("/api/apps").contentType(MediaType.APPLICATION_JSON)
				.content("{\"title\":\"Shop\",\"domain\":\"www.shop.com\",\"status\":true}"))
				.andExpect(status().isCreated())
				.andExpect(header().string("Location", "/api/apps/5"))
				.andExpect(jsonPath("$.appId").value(5));
	}

	@Test
	void rejectsMalformedJson() throws Exception {
		mvc.perform(post("/api/apps").contentType(MediaType.APPLICATION_JSON).content("{not json"))
				.andExpect(status().isBadRequest());
	}

	@Test
	void updatesApp() throws Exception {
		when(appService.update(eq(1L), any(AppDTO.class))).thenReturn(app(1, null));

		mvc.perform(put("/api/apps/1").contentType(MediaType.APPLICATION_JSON).content("{\"title\":\"Shop\"}"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.title").value("Shop"));
	}

	@Test
	void deletesApp() throws Exception {
		mvc.perform(delete("/api/apps/1")).andExpect(status().isNoContent());
		verify(appService).delete(1L);
	}

	@Test
	void deleteMissingAppReturns404() throws Exception {
		doThrow(new NotFoundException("App", 2L)).when(appService).delete(2L);
		mvc.perform(delete("/api/apps/2")).andExpect(status().isNotFound());
	}
}
