package scratch.coding.masterTable.dao.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import scratch.coding.dao.service.AppService;
import scratch.coding.entities.App;
import scratch.coding.masterTable.dao.MasterElementRepository;
import scratch.coding.masterTable.models.MasterElement;
import scratch.coding.masterTable.models.MasterElementPK;

@Service
public class MasterElementService {

	@Autowired
	private MasterElementRepository masterElementRepository;

	@Autowired
	private AppService appService;

    public MasterElement insertMasterElement(MasterElement masterElement) {
//    	try {
//            MasterElementPK pk = masterElement.getMasterElementPK();
//            List<MasterElement> existingElements = masterElementRepository.findByElementId(pk.getElementId());
//            List<MasterElement> existingAppElements = masterElementRepository.findByAppId(pk.getAppId());
//
//            if (existingElements != null && existingAppElements != null) {
//                for (MasterElement existingElement : existingElements) {
//                    if (existingElement.getMasterElementPK().getAppId().equals(pk.getAppId())) {
//                        // Update the existing element
//                        existingElement.setElementName(masterElement.getElementName());
//                        existingElement.setParentId(masterElement.getParentId());
//                        existingElement.setAttributes(masterElement.getAttributes());
//                        return masterElementRepository.save(existingElement);
//                    }
//                }
//            }
//
//            // Save the new masterElement if no matching row is found
//            return masterElementRepository.save(masterElement);
//        } catch (DataIntegrityViolationException e) {
//            e.printStackTrace();
//        }
        return masterElementRepository.save(masterElement);
    }
	
	public List<MasterElement> readMasterElement(Long appId) {
		
		List<MasterElement> masterElements = masterElementRepository.findByAppId(appId);
		
		return masterElementRepository.findByAppId(appId);
	}
}
