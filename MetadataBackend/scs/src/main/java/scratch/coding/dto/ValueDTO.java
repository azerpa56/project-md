package scratch.coding.dto;

/**
 * Request/response body for /api/values.
 * {@code tablesId} + {@code entityId} identify the row the value belongs to (e.g. table "element", element 12).
 * {@code value} holds the actual data and its JSON type must match {@code dataType}:
 * "string" and "date" take a string, "number" a number, "boolean" true/false.
 */
public class ValueDTO {

	private Long id;
	private Long tablesId;
	private Long entityId;
	private Long attributeId;
	private String dataType;
	private Object value;

	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public Long getTablesId() {
		return tablesId;
	}
	public void setTablesId(Long tablesId) {
		this.tablesId = tablesId;
	}
	public Long getEntityId() {
		return entityId;
	}
	public void setEntityId(Long entityId) {
		this.entityId = entityId;
	}
	public Long getAttributeId() {
		return attributeId;
	}
	public void setAttributeId(Long attributeId) {
		this.attributeId = attributeId;
	}
	public String getDataType() {
		return dataType;
	}
	public void setDataType(String dataType) {
		this.dataType = dataType;
	}
	public Object getValue() {
		return value;
	}
	public void setValue(Object value) {
		this.value = value;
	}
}
