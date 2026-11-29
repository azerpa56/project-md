package scratch.coding.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "ELEMENT_TABLE", schema = "scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class Element {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ENTITY_ID")
	private Long elementId;

	@Column(name = "name")
	private String name;

	public Element() {
		super();
	}
	public Element(String name) {
		super();
		this.name = name;
	}


	public Long getElementId() {
		return elementId;
	}

	public void setElementId(Long elementId) {
		this.elementId = elementId;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	@Override
	public String toString() {
		return "Element [elementId=" + elementId + ", name=" + name + "]";
	}

	
	
	
}
