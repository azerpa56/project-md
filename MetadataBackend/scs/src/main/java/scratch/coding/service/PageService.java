package scratch.coding.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scratch.coding.dto.PageDTO;
import scratch.coding.entities.App;
import scratch.coding.entities.Attribute;
import scratch.coding.entities.Element;
import scratch.coding.entities.Tables;
import scratch.coding.entities.Value;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.AppRepository;
import scratch.coding.repository.ElementRepository;

/**
 * Builds a page from the EAV tables and stores one back.
 *
 * <ul>
 * <li>Structure: {@link Element} rows of the app (tag, parent, section, position).</li>
 * <li>Content: the element's values in "value" (table "element", entityId = element id);
 * the attribute label is the HTML attribute name ("class", "src", "innerText"...)
 * and the typed table holds its value.</li>
 * </ul>
 */
@Service
public class PageService {

	static final String ELEMENT_TABLE = "element";
	static final String DEFAULT_SECTION = "main";

	@Autowired
	private AppRepository appRepository;
	@Autowired
	private ElementRepository elementRepository;
	@Autowired
	private ValueService valueService;

	/** Stage 1 of the flow: find the app by its domain and build its page JSON. */
	@Transactional(readOnly = true)
	public PageDTO build(String domain) {
		App app = findApp(domain);
		List<Element> elements = elementRepository.findPageElements(app);
		List<Long> ids = elements.stream().map(Element::getElementId).toList();

		List<Value> values = valueService.findForEntities(ELEMENT_TABLE, ids);
		Map<Long, Object> data = valueService.readData(values);
		Map<Long, List<PageDTO.Attr>> attributesByElement = new HashMap<>();
		for (Value v : values) {
			String label = v.getAttribute() != null ? v.getAttribute().getLabel() : null;
			if (label != null) {
				attributesByElement.computeIfAbsent(v.getEntityId(), k -> new ArrayList<>())
						.add(new PageDTO.Attr(label, present(data.get(v.getId()))));
			}
		}

		// Elements arrive sorted by position, so children and sections keep their order.
		Map<Long, List<Element>> childrenByParent = new HashMap<>();
		Map<String, List<Element>> rootsBySection = new LinkedHashMap<>();
		for (Element e : elements) {
			if (e.getParent() != null) {
				childrenByParent.computeIfAbsent(e.getParent().getElementId(), k -> new ArrayList<>()).add(e);
			} else {
				String section = e.getSection() == null || e.getSection().isBlank() ? DEFAULT_SECTION : e.getSection();
				rootsBySection.computeIfAbsent(section, k -> new ArrayList<>()).add(e);
			}
		}

		List<PageDTO.Section> sections = new ArrayList<>();
		rootsBySection.forEach((name, roots) -> sections.add(
				new PageDTO.Section(name, toNodes(roots, childrenByParent, attributesByElement))));
		return new PageDTO(String.valueOf(app.getAppId()), app.getTitle(), app.getDomain(), sections);
	}

	/**
	 * Replaces the whole page of an existing app with the given one, storing its
	 * structure in "element" and every attribute as an EAV value.
	 * Ids in the input are ignored; new ones are generated.
	 */
	@Transactional
	public PageDTO replace(String domain, PageDTO page) {
		App app = findApp(domain);
		clear(app);

		Tables elementTable = valueService.table(ELEMENT_TABLE);
		Map<String, Attribute> attributeCache = new HashMap<>();
		int[] rootPosition = { 0 };
		for (PageDTO.Section section : nullSafe(page.sections())) {
			String sectionName = section.sectionName() == null || section.sectionName().isBlank()
					? DEFAULT_SECTION : section.sectionName();
			for (PageDTO.Node node : nullSafe(section.elements())) {
				save(node, app, null, sectionName, rootPosition[0]++, elementTable, attributeCache);
			}
		}
		return build(domain);
	}

	/** Deletes every element of the app together with its values (leaves a blank template). */
	@Transactional
	public void clear(App app) {
		List<Long> ids = elementRepository.findPageElements(app).stream().map(Element::getElementId).toList();
		valueService.deleteForEntities(ELEMENT_TABLE, ids);
		elementRepository.detachParents(app);
		elementRepository.deleteByApp(app);
	}

	private App findApp(String domain) {
		return appRepository.findByDomain(domain).orElseThrow(() -> new NotFoundException("App", domain));
	}

	private void save(PageDTO.Node node, App app, Element parent, String section, int position,
			Tables elementTable, Map<String, Attribute> attributeCache) {
		if (node.elementName() == null || node.elementName().isBlank()) {
			throw new IllegalArgumentException("element_name is required");
		}
		Element element = new Element();
		element.setName(node.elementName());
		element.setApp(app);
		element.setParent(parent);
		element.setSection(parent == null ? section : null);
		element.setPosition(position);
		element = elementRepository.save(element);

		for (PageDTO.Attr attr : nullSafe(node.attributes())) {
			if (attr.name() == null || attr.name().isBlank()) {
				throw new IllegalArgumentException("attribute_name is required");
			}
			Attribute attribute = attributeCache.computeIfAbsent(attr.name(), valueService::attribute);
			valueService.add(elementTable, element.getElementId(), attribute, storable(attr.value()));
		}

		int childPosition = 0;
		for (PageDTO.Node child : nullSafe(node.children())) {
			save(child, app, element, null, childPosition++, elementTable, attributeCache);
		}
	}

	private List<PageDTO.Node> toNodes(List<Element> elements, Map<Long, List<Element>> childrenByParent,
			Map<Long, List<PageDTO.Attr>> attributesByElement) {
		List<PageDTO.Node> nodes = new ArrayList<>();
		for (Element e : elements) {
			Long id = e.getElementId();
			nodes.add(new PageDTO.Node(String.valueOf(id), e.getName(),
					toNodes(childrenByParent.getOrDefault(id, List.of()), childrenByParent, attributesByElement),
					attributesByElement.getOrDefault(id, List.of())));
		}
		return nodes;
	}

	/** Strings, numbers and booleans keep their type; anything else is stored as text. */
	private static Object storable(Object value) {
		if (value == null || value instanceof String || value instanceof Number || value instanceof Boolean) {
			return value;
		}
		return String.valueOf(value);
	}

	/** Numbers are stored as double; show whole ones without ".0" (width 500, not 500.0). */
	private static Object present(Object value) {
		if (value instanceof Double d && d == Math.rint(d) && !Double.isInfinite(d) && Math.abs(d) < 1e15) {
			return d.longValue();
		}
		return value;
	}

	private static <T> List<T> nullSafe(List<T> list) {
		return list == null ? List.of() : list;
	}
}
