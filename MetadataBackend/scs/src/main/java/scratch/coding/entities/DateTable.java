package scratch.coding.entities;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "DATE_TABLE", schema = "scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class DateTable {


	public DateTable(Date value) {
		super();
		this.value = value;
	}


	public DateTable() {
		super();
	}

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "DATA_TYPE_ID")
	private Long dataTypeId;

	@Column(name = "VALUE")
	private Date value;
	

	public Long getDataTypeId() {
		return dataTypeId;
	}

	public void setDataTypeId(Long dataTypeId) {
		this.dataTypeId = dataTypeId;
	}

	public Date getValue() {
		return value;
	}

	public void setValue(Date value) {
		this.value = value;
	}

	@Override
	public String toString() {
		return "StringTable [dataTypeId=" + dataTypeId + ", value=" + value + "]";
	}
	
	
	
	
	
	
    
	
}
