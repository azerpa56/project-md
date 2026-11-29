package scratch.coding.entities;

import java.util.List;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "APP_TABLE", schema = "scs")
@Getter
@Setter
@ToString
@NoArgsConstructor
public class App {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ENTITY_ID")
	private Long appId;

	@Column(name = "TITTLE")
	private String tittle;

	@Column(name = "DOMAIN", unique = true)
	private String domain;
	
	@Column(name = "STATUS")
	private boolean status;
	
	@ManyToOne
	@JoinColumn(name = "CUSTOMER_ID")
	@JsonBackReference
	@JsonIgnoreProperties("app")
	private Customer customer;
	
	@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "app_id") 
	private List<Value> values;
	
	public App() {
		super();
	}
	
	
	public App(String tittle, String domain, boolean status, Customer customer, List<Value> values) {
		super();
		this.tittle = tittle;
		this.domain = domain;
		this.status = status;
		this.customer = customer;
		this.values = values;
	}


	public Long getAppId() {
		return appId;
	}
	public void setAppId(Long appId) {
		this.appId = appId;
	}
	public String getTittle() {
		return tittle;
	}
	public void setTittle(String tittle) {
		this.tittle = tittle;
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
	public Customer getCustomer() {
		return customer;
	}
	public void setCustomer(Customer customer) {
		this.customer = customer;
	}
	
	public List<Value> getValues() {
		return values;
	}

	public void setValues(List<Value> values) {
		this.values = values;
	}

	public void setStatus(boolean status) {
		this.status = status;
	}

	@Override
	public String toString() {
		return "App [appId=" + appId + ", tittle=" + tittle + ", domain=" + domain + ", status=" + status
				+ ", customer=" + customer + ", values=" + values + "]";
	}

}
