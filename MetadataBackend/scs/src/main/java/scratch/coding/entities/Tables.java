package scratch.coding.entities;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "tables", schema = "scs")
public class Tables {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "TablesId")
    private Long TablesId;

	@Column(name = "table_name")
	private String tableName;
	
	@OneToMany(mappedBy = "Tables")
	private List<Value> Value;

	public Long getTablesId() {
		return TablesId;
	}

	public void setTablesId(Long tablesId) {
		TablesId = tablesId;
	}

	public String getTableName() {
		return tableName;
	}

	public void setTableName(String tableName) {
		this.tableName = tableName;
	}

	@JsonIgnore
	public List<Value> getValue() {
		return Value;
	}

	public void setValue(List<Value> value) {
		Value = value;
	}
	
	
	
}
