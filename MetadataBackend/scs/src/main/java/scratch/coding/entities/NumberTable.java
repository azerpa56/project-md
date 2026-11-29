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
@Table(name = "NUMBER_TABLE" , schema = "scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class NumberTable {


	public NumberTable() {
		super();
	}
	
	

	public NumberTable(Double value) {
		super();
		this.value = value;
	}

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "DATA_TYPE_ID")
	private Long dataTypeId;

	@Column(name = "VALUE")
	private Double value;
	

	public Long getDataTypeId() {
		return dataTypeId;
	}

	public void setDataTypeId(Long dataTypeId) {
		this.dataTypeId = dataTypeId;
	}

	public Double getValue() {
		return value;
	}

	public void setValue(Double value) {
		this.value = value;
	}

	@Override
	public String toString() {
		return "StringTable [dataTypeId=" + dataTypeId + ", value=" + value + "]";
	}
	
	
	
	
	
	
	
}
