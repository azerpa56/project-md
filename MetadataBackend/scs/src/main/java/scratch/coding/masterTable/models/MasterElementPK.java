package scratch.coding.masterTable.models;

import java.io.Serializable;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class MasterElementPK implements Serializable{

    @Column(name = "ELEMENT_ID")
    private Long elementId;

    @Column(name = "APP_ID")
    private Long appId;

    public MasterElementPK() {
        super();
    }

	public Long getElementId() {
		return elementId;
	}

	public void setElementId(Long elementId) {
		this.elementId = elementId;
	}

	public Long getAppId() {
		return appId;
	}

	public void setAppId(Long appId) {
		this.appId = appId;
	}

	@Override
	public String toString() {
		return "MasterElementPK [elementId=" + elementId + ", appId=" + appId + "]";
	}

	public MasterElementPK(Long elementId, Long appId) {
		super();
		this.elementId = elementId;
		this.appId = appId;
	}

}

