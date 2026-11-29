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
@Table(name = "TABLES_TABLE", schema = "scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class TABLE_TABLE {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "TABLE_ID")
    private Long tablesId;

	@Column(name = "table_name")
	private String tableName;

	public TABLE_TABLE(String tableName) {
		super();
		this.tableName = tableName;
	}

	public Long getTablesId() {
		return tablesId;
	}

	public void setTablesId(Long tablesId) {
		this.tablesId = tablesId;
	}

	public String getTableName() {
		return tableName;
	}

	public void setTableName(String tableName) {
		this.tableName = tableName;
	}

	public TABLE_TABLE() {
		super();
	}

	@Override
	public String toString() {
		return "TABLE_TABLE [tablesId=" + tablesId + ", tableName=" + tableName + "]";
	}
	
	
	
	
	
}
