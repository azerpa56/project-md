package scratch.coding.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 * A whole page as the frontend renders it (same shape as metadaFront's page.json).
 * Built from the EAV tables by PageService, and accepted back to (re)store a page.
 */
public record PageDTO(
		@JsonProperty("app_id") String appId,
		@JsonProperty("app_name") String appName,
		@JsonProperty("domain") String domain,
		@JsonProperty("sections") List<Section> sections) {

	public record Section(
			@JsonProperty("section_name") String sectionName,
			@JsonProperty("elements") List<Node> elements) {
	}

	public record Node(
			@JsonProperty("element_id") String elementId,
			@JsonProperty("element_name") String elementName,
			@JsonProperty("element_children") List<Node> children,
			@JsonProperty("attributes") List<Attr> attributes) {
	}

	public record Attr(
			@JsonProperty("attribute_name") String name,
			@JsonProperty("attribute_value") Object value) {
	}
}
