package scratch.coding.masterTable.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinColumns;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "MASTER_ATTRIBUTE", schema = "scs")
public class MasterAttribute {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ATTRIBUTE_ID")
	private Long attributeId;
	
	@Column(name = "ATTRIBUTE_NAME")
	private String attributeName;
	
	@Column(name = "ATTRIBUTE_VALUE", length = 10000)
	private String attributeValue;
    
    @ManyToOne
    @JoinColumns(
	{ @JoinColumn(name = "element_id", referencedColumnName = "element_id"),
			@JoinColumn(name = "app_id", referencedColumnName = "app_id") })
    private MasterElement masterElement;
    
    
	public MasterAttribute() {
		super();
	}

	public MasterAttribute(String attributeName, String attributeValue) {
		super();
		this.attributeName = attributeName;
		this.attributeValue = attributeValue;
	}

	public Long getAttributeId() {
		return attributeId;
	}

	public void setAttributeId(Long attributeId) {
		this.attributeId = attributeId;
	}

	public String getAttributeName() {
		return attributeName;
	}

	public void setAttributeName(String attributeName) {
		this.attributeName = attributeName;
	}

	public String getAttributeValue() {
		return attributeValue;
	}

	public void setAttributeValue(String attributeValue) {
		this.attributeValue = attributeValue;
	}

	@Override
	public String toString() {
		return "MasterAttribute [attributeId=" + attributeId + ", attributeName=" + attributeName + ", attributeValue="
				+ attributeValue + "]";
	}
	
	
}
