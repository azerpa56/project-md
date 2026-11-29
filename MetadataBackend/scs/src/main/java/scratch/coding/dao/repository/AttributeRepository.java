package scratch.coding.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.Attribute;

public interface AttributeRepository extends JpaRepository<Attribute, Long> {

}
