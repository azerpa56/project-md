package scratch.coding.masterTable.models;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinColumns;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import scratch.coding.entities.Value;

@Entity
@Table(name = "MASTER_ELEMENT", schema = "scs")
public class MasterElement {

	@EmbeddedId
	private MasterElementPK masterElementPK;
	
	@Column(name = "ELEMENT_NAME")
	private String elementName;
	
	@Column(name = "PARENT_ID")
	private Long parentId;

	@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
	@JoinColumns({
        @JoinColumn(name = "element_id", referencedColumnName = "element_id"),
        @JoinColumn(name = "app_id", referencedColumnName = "app_id")
    })
	private List<MasterAttribute> attributes;

	 public MasterElement(MasterElementPK masterElementPK, String elementName, Long parentId, List<MasterAttribute> attributes) {
	        super();
	        this.masterElementPK = masterElementPK;
	        this.elementName = elementName;
	        this.parentId = parentId;
	        this.attributes = attributes;
	    }

	    public MasterElement() {
	        super();
	    }

	    @Override
	    public String toString() {
	        return "MasterElement [masterElementPK=" + masterElementPK + ", elementName=" + elementName + ", parentId=" + parentId + ", attributes=" + attributes + "]";
	    }

	    public MasterElementPK getMasterElementPK() {
	        return masterElementPK;
	    }

	    public void setMasterElementPK(MasterElementPK masterElementPK) {
	        this.masterElementPK = masterElementPK;
	    }

	    public String getElementName() {
	        return elementName;
	    }

	    public void setElementName(String elementName) {
	        this.elementName = elementName;
	    }

	    public Long getParentId() {
	        return parentId;
	    }

	    public void setParentId(Long parentId) {
	        this.parentId = parentId;
	    }

	    public List<MasterAttribute> getAttributes() {
	        return attributes;
	    }

	    public void setAttributes(List<MasterAttribute> attributes) {
	        this.attributes = attributes;
	    }


	    public void setMasterElementPK(Long elementId, Long appId) {
    		this.masterElementPK = new MasterElementPK(elementId, appId);
		}


}
