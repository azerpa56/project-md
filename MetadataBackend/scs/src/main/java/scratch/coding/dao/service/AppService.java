package scratch.coding.dao.service;


import java.util.Iterator;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.persistence.EntityNotFoundException;
import scratch.coding.dao.repository.AppRepository;
import scratch.coding.entities.App;
import scratch.coding.entities.Customer;
import scratch.coding.entities.Value;

@Service
public class AppService {
	
	@Autowired
	private AppRepository appRepository;
	
	@Autowired
	private ValueService valueService;
	
	public App insertApp(App app) {

		if (app.getCustomer() != null) {
			return appRepository.save(app);
		}else{
			throw new EntityNotFoundException("Customer is" + app.getCustomer());
		}		
	}
	
	public List<App> readApp() {
		return appRepository.findAll();
	}
	
	public App readDataApp(String domain) {
		return appRepository.getAppDomain(domain);
}
	
	public App updateApp(App appUpdate) {
	    App appFound = appRepository.getAppDomain(appUpdate.getDomain());

	    if (appFound != null && appFound.getValues() != null && !appFound.getValues().isEmpty() &&
	        appUpdate != null && appUpdate.getValues() != null && !appUpdate.getValues().isEmpty()) {

	        List<Value> valuesToAdd = appUpdate.getValues(); // Store the list for easier access

	        for (Value valueUpdate : valuesToAdd) { // Iterate through each value in the update list
	            Long idToRemove = valueUpdate.getId();

	            Iterator<Value> iterator = appFound.getValues().iterator();
	            while (iterator.hasNext()) {
	                Value valueFound = iterator.next();
	                if (valueFound.getId() != null && valueFound.getId().equals(idToRemove)) {
	                    iterator.remove();
	                    break; // Remove the break if you want to remove all matching IDs
	                }
	            }
	            appFound.getValues().add(valueUpdate); // Add the current value from the update list
	        }

	        appFound.getValues().forEach(System.out::println);

	        return appRepository.save(appFound);
	    } else {
	        // Handle null or empty cases as before (very important!)
	        return null; // Or throw an exception, or return appUpdate, as needed
	    }
	}
	
	public List<App> searchCustomer(Long customerId) {
		List<App> apps = appRepository.getCustomer(customerId);
	    apps.forEach(app -> valueService.setValues(app.getValues()));
		return appRepository.getCustomer(customerId);
	}

	public List<App> getApps() {
		App app = appRepository.findAll().get(0);
		valueService.setValues(app.getValues());
		return appRepository.findAll();
	}

	public App searchApp(Long appId) {
		App app = (App) appRepository.getAppById(appId);
		valueService.setValues((app).getValues());
		return appRepository.getAppById(appId);
	}
	
}
