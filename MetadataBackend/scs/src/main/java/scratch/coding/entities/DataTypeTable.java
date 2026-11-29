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
@Table(name = "DATA_TYPE_TABLE", schema = "scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class DataTypeTable {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "dataTypeId")
	private Long dataTypeId;
		
	@Column(name = "type")
	private String type;

	public DataTypeTable(String type) {
		super();
		this.type = type;
	}

	public DataTypeTable() {
		super();
	}

	public Long getDataTypeId() {
		return dataTypeId;
	}

	public void setDataTypeId(Long dataTypeId) {
		this.dataTypeId = dataTypeId;
	}

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	@Override
	public String toString() {
		return "DataType [dataTypeId=" + dataTypeId + ", type=" + type + "]";
	}

	

}
