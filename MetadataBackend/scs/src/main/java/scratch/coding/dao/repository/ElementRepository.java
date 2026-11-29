package scratch.coding.dao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import scratch.coding.entities.Element;

public interface ElementRepository extends JpaRepository<Element, Long> {

}
