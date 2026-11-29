package scratch.coding.entities;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name="attribute", schema="scs")
public class Attribute {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "AttributeId")
	private Long AttributeId;
	
	@Column(name = "label")
	private String label;
	
	@OneToMany(mappedBy = "Attribute")
	private List<Value> Value;

	public Long getAttributeId() {
		return AttributeId;
	}

	public void setAttributeId(Long attributeId) {
		AttributeId = attributeId;
	}

	public String getLabel() {
		return label;
	}

	public void setLabel(String label) {
		this.label = label;
	}

	@JsonIgnore
	public List<Value> getValue() {
		return Value;
	}

	public void setValue(List<Value> value) {
		Value = value;
	}
	
	
}
