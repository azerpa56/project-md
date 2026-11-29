package scratch.coding;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;
import org.springframework.boot.test.context.SpringBootTest;

/** Needs a running PostgreSQL; runs only when DB_PASSWORD is set. */
@SpringBootTest
@EnabledIfEnvironmentVariable(named = "DB_PASSWORD", matches = ".+")
class ScsApplicationTests {

	@Test
	void contextLoads() {
	}

}
