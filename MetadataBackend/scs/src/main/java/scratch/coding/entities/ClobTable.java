package scratch.coding.entities;

import org.hibernate.annotations.Type;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;

@Entity
@Table(name = "CLOB_TABLE", schema = "scs")
public class ClobTable {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "DATA_TYPE_ID")
	private Long dataTypeId;
	
//	@Lob
//	@Column(name = "VALUE", columnDefinition = "TEXT")
	@Column(name = "VALUE", length = 10000)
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

	public ClobTable() {
		super();
	}

	public ClobTable(String value) {
		super();
		this.value = value;
	}

	@Override
	public String toString() {
		return "ClobTable [dataTypeId=" + dataTypeId + ", value=" + value + "]";
	}
	
	
}
