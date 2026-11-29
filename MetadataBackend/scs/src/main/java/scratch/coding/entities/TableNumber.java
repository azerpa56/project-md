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
@Table(name = "numbers" , schema = "scs")
public class TableNumber {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "numberId")
	private Long numberId;

	@OneToOne
    @JoinColumn(name = "idValue",  referencedColumnName = "id")
    private Value value;
	
	@Column(name = "valueType")
	private Double valueType;

	public Long getNumberId() {
		return numberId;
	}

	public void setNumberId(Long numberId) {
		this.numberId = numberId;
	}

	public Value getValue() {
		return value;
	}

	public void setValue(Value value) {
		this.value = value;
	}

	public Double getValueType() {
		return valueType;
	}

	public void setValueType(Double valueType) {
		this.valueType = valueType;
	}

	
}
