package scratch.coding.dao;


public class ValueDTO {
	private Long id;
	
	private Long idTables;
	
	private Long entityId;
	
	private Long attributeId;
	
	private Long dataTypeId;
	
	private Long valueId;

	public ValueDTO(Long id, Long idTables, Long entityId, Long attributeId, Long dataTypeId, Long valueId) {
		super();
		this.id = id;
		this.idTables = idTables;
		this.entityId = entityId;
		this.attributeId = attributeId;
		this.dataTypeId = dataTypeId;
		this.valueId = valueId;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Long getIdTables() {
		return idTables;
	}

	public void setIdTables(Long idTables) {
		this.idTables = idTables;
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

	public Long getDataTypeId() {
		return dataTypeId;
	}

	public void setDataTypeId(Long dataTypeId) {
		this.dataTypeId = dataTypeId;
	}

	public Long getValueId() {
		return valueId;
	}

	public void setValueId(Long valueId) {
		this.valueId = valueId;
	}
	
	
}
