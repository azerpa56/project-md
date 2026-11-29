package scratch.coding.controllers;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import scratch.coding.dto.ValueDTO;
import scratch.coding.service.ValueService;

@WebMvcTest(ValueController.class)
class ValueControllerTest {

	@Autowired
	private MockMvc mvc;

	@MockBean
	private ValueService valueService;

	@Test
	void returnsTypedValue() throws Exception {
		ValueDTO dto = new ValueDTO();
		dto.setId(4L);
		dto.setAttributeId(2L);
		dto.setDataType("number");
		dto.setValue(15.5);
		when(valueService.findById(4L)).thenReturn(dto);

		mvc.perform(get("/api/values/4"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.dataType").value("number"))
				.andExpect(jsonPath("$.value").value(15.5));
	}

	@Test
	void createsValue() throws Exception {
		ValueDTO saved = new ValueDTO();
		saved.setId(9L);
		saved.setDataType("string");
		saved.setValue("div");
		when(valueService.create(any(ValueDTO.class))).thenReturn(saved);

		mvc.perform(post("/api/values").contentType(MediaType.APPLICATION_JSON)
				.content("{\"dataType\":\"string\",\"value\":\"div\"}"))
				.andExpect(status().isCreated())
				.andExpect(header().string("Location", "/api/values/9"));
	}

	@Test
	void invalidDataTypeIsBadRequest() throws Exception {
		when(valueService.create(any(ValueDTO.class)))
				.thenThrow(new IllegalArgumentException("dataType must be one of [string, number, date, boolean]"));

		mvc.perform(post("/api/values").contentType(MediaType.APPLICATION_JSON)
				.content("{\"dataType\":\"color\",\"value\":\"red\"}"))
				.andExpect(status().isBadRequest());
	}
}
