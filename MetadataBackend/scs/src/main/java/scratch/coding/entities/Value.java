package scratch.coding.entities;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "VALUE_TABLE", schema = "scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class Value <T>{

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "VALUE_ID")
	private Long id;
	
	@ManyToOne
	@JoinColumn(name = "TABLE_ID")
	private TABLE_TABLE tables;
	
	@Column(name="ENTITY_ID")
	private Long entityId;

	@Column(name="OBJECT_ID")
	private String objectId;
	
	@ManyToOne
	@JoinColumn(name = "ATTRIBUTE_ID")
	private Attribute attribute;
	
	@ManyToOne
	@JoinColumn(name="DATA_TYPE_TABLE_ID")
	private DataTypeTable dataTypeTableId;
	
	@Column(name="DATA_TYPE_ENTITY_ID")
	private Long dataTypeEntityId;
	
	@Transient
	private T table;
	
	@Transient
	private T value;

	public Value() {
		super();
	}

	public Value(TABLE_TABLE tables, Long entityId, String objectId, Attribute attribute, DataTypeTable dataTypeTableId,
			Long dataTypeEntityId, T table, T value) {
		super();
		this.tables = tables;
		this.entityId = entityId;
		this.objectId = objectId;
		this.attribute = attribute;
		this.dataTypeTableId = dataTypeTableId;
		this.dataTypeEntityId = dataTypeEntityId;
		this.table = table;
		this.value = value;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public TABLE_TABLE getTables() {
		return tables;
	}

	public void setTables(TABLE_TABLE tables) {
		this.tables = tables;
	}

	public Long getEntityId() {
		return entityId;
	}

	public void setEntityId(Long entityId) {
		this.entityId = entityId;
	}

	public Attribute getAttribute() {
		return attribute;
	}

	public void setAttribute(Attribute attribute) {
		this.attribute = attribute;
	}

	public DataTypeTable getDataTypeTableId() {
		return dataTypeTableId;
	}

	public void setDataTypeTableId(DataTypeTable dataTypeTableId) {
		this.dataTypeTableId = dataTypeTableId;
	}

	public Long getDataTypeEntityId() {
		return dataTypeEntityId;
	}

	public void setDataTypeEntityId(Long dataTypeEntityId) {
		this.dataTypeEntityId = dataTypeEntityId;
	}

	public T getTable() {
		return table;
	}

	public void setTable(T table) {
		this.table = table;
	}

	public T getValue() {
		return value;
	}

	public void setValue(T value) {
		this.value = value;
	}
	
	
	public String getObjectId() {
		return objectId;
	}

	public void setObjectId(String objectId) {
		this.objectId = objectId;
	}

	@Override
	public String toString() {
		return "Value [id=" + id + ", tables=" + tables + ", entityId=" + entityId + ", objectId=" + objectId
				+ ", attribute=" + attribute + ", dataTypeTableId=" + dataTypeTableId + ", dataTypeEntityId="
				+ dataTypeEntityId + ", table=" + table + ", value=" + value + "]";
	}

}
