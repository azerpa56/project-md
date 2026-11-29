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
@Table(name="Boolean", schema="scs")
public class TableBoolean {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "BooleanId")
	private Long BooleanId;
	
	@OneToOne
    @JoinColumn(name = "idValue",  referencedColumnName = "id")
    private Value value;

	@Column(name="valueType")
	private Boolean valueType;

	public Long getBooleanId() {
		return BooleanId;
	}

	public void setBooleanId(Long booleanId) {
		BooleanId = booleanId;
	}

	public Value getValue() {
		return value;
	}

	public void setValue(Value value) {
		this.value = value;
	}

	public Boolean getValueType() {
		return valueType;
	}

	public void setValueType(Boolean valueType) {
		this.valueType = valueType;
	}
	
	
	
	
}
