package scratch.coding.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "app", schema = "scs")
public class App {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "AppId")
	private Long AppId;

	@Column(name = "title")
	private String Title;
	
	@Column(name = "domain", unique = true)
	private String Domain;
	
	@Column(name = "status")
	private Boolean Status;
	
	@ManyToOne
	@JoinColumn(name = "CustomerId",  referencedColumnName = "CustomerId")
	private Customer Customer;

	public Long getAppId() {
		return AppId;
	}

	public void setAppId(Long appId) {
		AppId = appId;
	}

	public String getTitle() {
		return Title;
	}

	public void setTitle(String title) {
		Title = title;
	}

	public String getDomain() {
		return Domain;
	}

	public void setDomain(String domain) {
		Domain = domain;
	}

	public Boolean getStatus() {
		return Status;
	}

	public void setStatus(Boolean status) {
		Status = status;
	}

	public Customer getCustomer() {
		return Customer;
	}

	public void setCustomer(Customer customer) {
		Customer = customer;
	}
	
	
	
	
}
