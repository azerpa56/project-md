package scratch.coding.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "STRING_TABLE", schema = "scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class StringTable {
	
	public StringTable() {
		super();
	}
	
	public StringTable(Long dataTypeId, String value) {
		super();
		this.dataTypeId = dataTypeId;
		this.value = value;
	}
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "DATA_TYPE_ID")
	private Long dataTypeId;

	@Column(name = "VALUE")
	private String value;
	

	public Long getDataTypeId() {
		return dataTypeId;
	}

	public void setDataTypeId(Long dataTypeId) {
		this.dataTypeId = dataTypeId;
	}

	public String getValue() {
		return value;
	}

	public void setValue(String value) {
		this.value = value;
	}

	@Override
	public String toString() {
		return "StringTable [dataTypeId=" + dataTypeId + ", value=" + value + "]";
	}
	
	
	
	
}
