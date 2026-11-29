package scratch.coding.models;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import scratch.coding.entities.Value;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Metadata {

	@SuppressWarnings("rawtypes")
	@JsonProperty("metadata")
	private List<Value> metadata;
	
	public Metadata() {
		super();
	}
	public Metadata(List<Value> metadata) {
		super();
		this.metadata = metadata;
	}
	@SuppressWarnings("rawtypes")
	public List<Value> getMetadata() {
		return metadata;
	}
	@SuppressWarnings("rawtypes")
	public void setMetadata(List<Value> metadata) {
		this.metadata = metadata;
	}
	@Override
	public String toString() {
		return "Metadata [metadata=" + metadata + "]";
	}
}
