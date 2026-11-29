package scratch.coding.dto;

import scratch.coding.entities.Element;

/** Request/response body for /api/elements. */
public record ElementDTO(Long elementId, String name, Long appId, Long parentId, String section, Integer position) {

	public static ElementDTO from(Element e) {
		return new ElementDTO(e.getElementId(), e.getName(),
				e.getApp() != null ? e.getApp().getAppId() : null,
				e.getParent() != null ? e.getParent().getElementId() : null,
				e.getSection(), e.getPosition());
	}
}
