package scratch.coding.models;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import scratch.coding.entities.Value;

@JsonIgnoreProperties(ignoreUnknown = true)
public class RelationValue<T> {

	@JsonProperty
	private Long table_id;
	
	@JsonProperty
	private Long entity_id;
	
	@JsonProperty
	private List<Value<T>> values;
	public RelationValue() {
		super();
	}
	
	public RelationValue(Long table_id, Long entity_id, List<Value<T>> values) {
		super();
		this.table_id = table_id;
		this.entity_id = entity_id;
		this.values = values;
	}

	public Long getTable_id() {
		return table_id;
	}

	public void setTable_id(Long table_id) {
		this.table_id = table_id;
	}

	public Long getEntity_id() {
		return entity_id;
	}

	public void setEntity_id(Long entity_id) {
		this.entity_id = entity_id;
	}

	public List<Value<T>> getValues() {
		return values;
	}

	public void setValues(List<Value<T>> values) {
		this.values = values;
	}

	@Override
	public String toString() {
		return "RelationValue [table_id=" + table_id + ", entity_id=" + entity_id + ", values=" + values + "]";
	}
	
}
