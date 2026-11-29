package scratch.coding.entities;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name="BOOLEAN_TABLE", schema="scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class BooleanTable {
	public BooleanTable() {
		super();
	}

	public BooleanTable(Boolean value) {
		super();
		this.value = value;
	}
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "DATA_TYPE_ID")
	private Long dataTypeId;

	@Column(name = "VALUE")
	private Boolean value;
	

	public Long getDataTypeId() {
		return dataTypeId;
	}

	public void setDataTypeId(Long dataTypeId) {
		this.dataTypeId = dataTypeId;
	}

	public Boolean getValue() {
		return value;
	}

	public void setValue(Boolean value) {
		this.value = value;
	}

	@Override
	public String toString() {
		return "StringTable [dataTypeId=" + dataTypeId + ", value=" + value + "]";
	}
	
	
	
	
	
}
