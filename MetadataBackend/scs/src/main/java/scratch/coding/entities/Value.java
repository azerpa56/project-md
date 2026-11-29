package scratch.coding.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

/**
 * Central EAV row: "entity {@code entityId} of table {@code tables} has attribute
 * {@code attribute} = (the row in the typed table for {@code dataType})".
 * entityId is polymorphic (app, element, customer...), so it has no foreign key.
 */
@Entity
@Table(name = "value", schema = "scs")
public class Value {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;

	@ManyToOne
	@JoinColumn(name = "idTables")
	private Tables Tables;

	/** Id of the row in the table named by {@link #getTables()}. */
	@Column(name = "EntityId")
	private Long entityId;

	@ManyToOne
	@JoinColumn(name = "AttributeId", referencedColumnName = "AttributeId")
	private Attribute Attribute;

	/** "string", "number", "date" or "boolean": which typed table holds the data. */
	@Column(name = "DataType")
	private String DataType;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Tables getTables() {
		return Tables;
	}

	public void setTables(Tables tables) {
		Tables = tables;
	}

	public Long getEntityId() {
		return entityId;
	}

	public void setEntityId(Long entityId) {
		this.entityId = entityId;
	}

	public Attribute getAttribute() {
		return Attribute;
	}

	public void setAttribute(Attribute attribute) {
		Attribute = attribute;
	}

	public String getDataType() {
		return DataType;
	}

	public void setDataType(String dataType) {
		DataType = dataType;
	}
}
