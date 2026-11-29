package scratch.coding.support;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.TestPropertySource;

import scratch.coding.service.AppService;
import scratch.coding.service.CustomerService;
import scratch.coding.service.ElementService;
import scratch.coding.service.PageService;
import scratch.coding.service.ValueService;

/**
 * Boots the real JPA mappings and services against in-memory H2 in PostgreSQL mode,
 * so the EAV logic can be tested without a PostgreSQL server.
 */
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Import({ ValueService.class, AppService.class, CustomerService.class, ElementService.class, PageService.class })
@TestPropertySource(properties = {
		"spring.datasource.url=jdbc:h2:mem:scs;MODE=PostgreSQL;NON_KEYWORDS=VALUE;INIT=CREATE SCHEMA IF NOT EXISTS scs",
		"spring.datasource.username=sa", "spring.datasource.password=",
		"spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect",
		"spring.jpa.hibernate.ddl-auto=create-drop" })
public @interface H2JpaTest {
}
