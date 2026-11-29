package scratch.coding.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class ValueServiceTest {

	@Test
	void normalizesDataType() {
		assertEquals("number", ValueService.normalizeType("  Number "));
		assertThrows(IllegalArgumentException.class, () -> ValueService.normalizeType("color"));
		assertThrows(IllegalArgumentException.class, () -> ValueService.normalizeType(null));
	}

	@Test
	void checksValueMatchesDataType() {
		assertEquals(3, ValueService.checkData("number", 3));
		assertEquals(true, ValueService.checkData("boolean", true));
		assertEquals("2024-07-01", ValueService.checkData("date", "2024-07-01"));
		assertNull(ValueService.checkData("string", null));
		assertThrows(IllegalArgumentException.class, () -> ValueService.checkData("number", "15"));
		assertThrows(IllegalArgumentException.class, () -> ValueService.checkData("boolean", "true"));
		assertThrows(IllegalArgumentException.class, () -> ValueService.checkData("string", 5));
	}
}
