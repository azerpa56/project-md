package scratch.coding.dto;

import scratch.coding.entities.App;

/** Request/response body for /api/apps. */
public class AppDTO {

	private Long appId;
	private String title;
	private String domain;
	private Boolean status;
	private Long customerId;

	public static AppDTO from(App app) {
		AppDTO dto = new AppDTO();
		dto.appId = app.getAppId();
		dto.title = app.getTitle();
		dto.domain = app.getDomain();
		dto.status = app.getStatus();
		dto.customerId = app.getCustomer() != null ? app.getCustomer().getCustomerId() : null;
		return dto;
	}

	public Long getAppId() {
		return appId;
	}
	public void setAppId(Long appId) {
		this.appId = appId;
	}
	public String getTitle() {
		return title;
	}
	public void setTitle(String title) {
		this.title = title;
	}
	public String getDomain() {
		return domain;
	}
	public void setDomain(String domain) {
		this.domain = domain;
	}
	public Boolean getStatus() {
		return status;
	}
	public void setStatus(Boolean status) {
		this.status = status;
	}
	public Long getCustomerId() {
		return customerId;
	}
	public void setCustomerId(Long customerId) {
		this.customerId = customerId;
	}
}
