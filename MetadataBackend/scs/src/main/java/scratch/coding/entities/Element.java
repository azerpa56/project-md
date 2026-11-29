package scratch.coding.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

/**
 * One HTML element of an app's page. Only the page structure lives here
 * (tag, owning app, parent, section, order); its HTML attributes and text
 * are stored as EAV rows in "value" (table "element", entityId = ElementId).
 */
@Entity
@Table(name = "element", schema = "scs")
public class Element {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ElementId")
	private Long ElementId;

	/** HTML tag name, e.g. "div", "img". */
	@Column(name = "name")
	private String Name;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "AppId", referencedColumnName = "AppId")
	private App app;

	/** Parent element; null for the top-level elements of a section. */
	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "ParentId", referencedColumnName = "ElementId")
	private Element parent;

	/** Section of the page ("header", "main", ...); set on top-level elements. */
	@Column(name = "section")
	private String section;

	/** Order among its siblings. */
	@Column(name = "position")
	private Integer position;

	public Long getElementId() {
		return ElementId;
	}

	public void setElementId(Long elementId) {
		ElementId = elementId;
	}

	public String getName() {
		return Name;
	}

	public void setName(String name) {
		Name = name;
	}

	public App getApp() {
		return app;
	}

	public void setApp(App app) {
		this.app = app;
	}

	public Element getParent() {
		return parent;
	}

	public void setParent(Element parent) {
		this.parent = parent;
	}

	public String getSection() {
		return section;
	}

	public void setSection(String section) {
		this.section = section;
	}

	public Integer getPosition() {
		return position;
	}

	public void setPosition(Integer position) {
		this.position = position;
	}
}
