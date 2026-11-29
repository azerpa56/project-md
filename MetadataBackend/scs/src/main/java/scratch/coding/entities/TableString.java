package scratch.coding.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "string", schema = "scs")
public class TableString {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "stringId")
	private Long stringId;

	@OneToOne
    @JoinColumn(name = "idValue",  referencedColumnName = "id")
    private Value value;


	@Column(name = "valueType")
	private String valueType;


	public Long getStringId() {
		return stringId;
	}


	public void setStringId(Long stringId) {
		this.stringId = stringId;
	}


	public Value getValue() {
		return value;
	}


	public void setValue(Value value) {
		this.value = value;
	}


	public String getValueType() {
		return valueType;
	}


	public void setValueType(String valueType) {
		this.valueType = valueType;
	}
	
	
	
	
}
