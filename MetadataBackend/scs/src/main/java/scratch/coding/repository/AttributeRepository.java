package scratch.coding.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.Attribute;

public interface AttributeRepository extends JpaRepository<Attribute, Long> {

	Optional<Attribute> findByLabel(String label);
}
