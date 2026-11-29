package scratch.coding.entities;

import java.util.List;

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
@Table(name="ATTRIBUTE_TABLE", schema="scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class Attribute {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ATTRIBUTE_ID")
	private Long attributeId;
	
	@Column(name = "LABEL")
	private String label;

	public Attribute( String label) {
		super();
		this.label = label;
	}

	public Attribute() {
		super();
	}

	@Override
	public String toString() {
		return "Attribute [attributeId=" + attributeId + ", label=" + label + "]";
	}

	public Long getAttributeId() {
		return attributeId;
	}

	public void setAttributeId(Long attributeId) {
		this.attributeId = attributeId;
	}

	public String getLabel() {
		return label;
	}

	public void setLabel(String label) {
		this.label = label;
	}
	
	
	
}
