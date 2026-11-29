package scratch.coding.service;

import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scratch.coding.dto.ValueDTO;
import scratch.coding.entities.Attribute;
import scratch.coding.entities.TableBoolean;
import scratch.coding.entities.TableDate;
import scratch.coding.entities.TableNumber;
import scratch.coding.entities.TableString;
import scratch.coding.entities.Tables;
import scratch.coding.entities.Value;
import scratch.coding.exceptions.NotFoundException;
import scratch.coding.repository.AppRepository;
import scratch.coding.repository.AttributeRepository;
import scratch.coding.repository.BooleanRepository;
import scratch.coding.repository.CustomerRepository;
import scratch.coding.repository.DateRepository;
import scratch.coding.repository.ElementRepository;
import scratch.coding.repository.NumberRepository;
import scratch.coding.repository.StringRepository;
import scratch.coding.repository.TablesRepository;
import scratch.coding.repository.ValueRepository;

/**
 * A metadata value is one row in "value" plus one row in the typed table
 * (string, numbers, date or Boolean) picked by its dataType. This service keeps both in sync.
 */
@Service
public class ValueService {

	public static final List<String> DATA_TYPES = List.of("string", "number", "date", "boolean");

	@Autowired
	private ValueRepository valueRepository;
	@Autowired
	private TablesRepository tablesRepository;
	@Autowired
	private AttributeRepository attributeRepository;
	@Autowired
	private AppRepository appRepository;
	@Autowired
	private ElementRepository elementRepository;
	@Autowired
	private CustomerRepository customerRepository;
	@Autowired
	private StringRepository stringRepository;
	@Autowired
	private NumberRepository numberRepository;
	@Autowired
	private DateRepository dateRepository;
	@Autowired
	private BooleanRepository booleanRepository;

	public Value insertValue(Value value) {
		return valueRepository.save(value);
	}

	public Value updateValue(Value value) {
		return valueRepository.save(value);
	}

	// ---- /api/values -------------------------------------------------------

	@Transactional(readOnly = true)
	public List<ValueDTO> findAll() {
		return toDtos(valueRepository.findAll());
	}

	@Transactional(readOnly = true)
	public ValueDTO findById(Long id) {
		return toDtos(List.of(load(id))).get(0);
	}

	@Transactional
	public ValueDTO create(ValueDTO dto) {
		Value value = new Value();
		applyLinks(dto, value);
		value = store(value, normalizeType(dto.getDataType()), dto.getValue());
		return toDtos(List.of(value)).get(0);
	}

	@Transactional
	public ValueDTO update(Long id, ValueDTO dto) {
		Value value = load(id);
		applyLinks(dto, value);
		value = store(value, normalizeType(dto.getDataType()), dto.getValue());
		return toDtos(List.of(value)).get(0);
	}

	@Transactional
	public void delete(Long id) {
		deleteAll(List.of(load(id)));
	}

	// ---- building blocks shared with PageService ---------------------------

	/** Returns the catalog row for a table name ("app", "element", ...), creating it if missing. */
	@Transactional
	public Tables table(String tableName) {
		return tablesRepository.findByTableName(tableName).orElseGet(() -> {
			Tables t = new Tables();
			t.setTableName(tableName);
			return tablesRepository.save(t);
		});
	}

	/** Returns the attribute with this label, creating it if missing. */
	@Transactional
	public Attribute attribute(String label) {
		return attributeRepository.findByLabel(label).orElseGet(() -> {
			Attribute a = new Attribute();
			a.setLabel(label);
			return attributeRepository.save(a);
		});
	}

	/** Creates a new value for an entity, picking the typed table from the Java type of {@code data}. */
	@Transactional
	public Value add(Tables table, Long entityId, Attribute attribute, Object data) {
		Value value = new Value();
		value.setTables(table);
		value.setEntityId(entityId);
		value.setAttribute(attribute);
		return store(value, inferType(data), data);
	}

	/** All values of the given rows of one table, in insertion order. */
	@Transactional(readOnly = true)
	public List<Value> findForEntities(String tableName, Collection<Long> entityIds) {
		return entityIds.isEmpty() ? List.of() : valueRepository.findForEntities(tableName, entityIds);
	}

	/** Reads the typed data of many values with one query per typed table. Key: value id. */
	@Transactional(readOnly = true)
	public Map<Long, Object> readData(Collection<Value> values) {
		List<Long> ids = values.stream().map(Value::getId).toList();
		Map<Long, Object> data = new HashMap<>();
		if (ids.isEmpty()) {
			return data;
		}
		stringRepository.findByValue_IdIn(ids).forEach(r -> data.put(r.getValue().getId(), r.getValueType()));
		dateRepository.findByValue_IdIn(ids).forEach(r -> data.put(r.getValue().getId(), r.getValueType()));
		numberRepository.findByValue_IdIn(ids).forEach(r -> data.put(r.getValue().getId(), r.getValueType()));
		booleanRepository.findByValue_IdIn(ids).forEach(r -> data.put(r.getValue().getId(), r.getValueType()));
		return data;
	}

	/** Deletes values together with their typed rows. */
	@Transactional
	public void deleteAll(Collection<Value> values) {
		List<Long> ids = values.stream().map(Value::getId).toList();
		if (ids.isEmpty()) {
			return;
		}
		stringRepository.deleteAll(stringRepository.findByValue_IdIn(ids));
		dateRepository.deleteAll(dateRepository.findByValue_IdIn(ids));
		numberRepository.deleteAll(numberRepository.findByValue_IdIn(ids));
		booleanRepository.deleteAll(booleanRepository.findByValue_IdIn(ids));
		valueRepository.deleteAll(values);
	}

	/** Deletes every value attached to the given rows of a table (used when those rows are deleted). */
	@Transactional
	public void deleteForEntities(String tableName, Collection<Long> entityIds) {
		deleteAll(findForEntities(tableName, entityIds));
	}

	// ---- internals ---------------------------------------------------------

	private Value load(Long id) {
		return valueRepository.findById(id).orElseThrow(() -> new NotFoundException("Value", id));
	}

	private void applyLinks(ValueDTO dto, Value value) {
		Long tablesId = dto.getTablesId();
		Long attributeId = dto.getAttributeId();
		Tables table = tablesId == null ? null
				: tablesRepository.findById(tablesId).orElseThrow(() -> new NotFoundException("Tables", tablesId));
		value.setTables(table);
		value.setEntityId(dto.getEntityId());
		value.setAttribute(attributeId == null ? null
				: attributeRepository.findById(attributeId)
						.orElseThrow(() -> new NotFoundException("Attribute", attributeId)));
		checkEntityExists(table, dto.getEntityId());
	}

	/** entityId has no foreign key (it is polymorphic), so check it against the table it names. */
	private void checkEntityExists(Tables table, Long entityId) {
		if (table == null || entityId == null) {
			return;
		}
		String name = table.getTableName() == null ? "" : table.getTableName().toLowerCase(Locale.ROOT);
		boolean exists = switch (name) {
			case "app" -> appRepository.existsById(entityId);
			case "element" -> elementRepository.existsById(entityId);
			case "customer" -> customerRepository.existsById(entityId);
			default -> true; // unknown table: nothing to check against
		};
		if (!exists) {
			throw new NotFoundException(table.getTableName(), entityId);
		}
	}

	/** Saves the value row and moves/updates its data in the typed table for {@code type}. */
	private Value store(Value value, String type, Object data) {
		checkData(type, data);
		if (value.getId() != null && !type.equals(value.getDataType())) {
			deleteTyped(value.getId());
		}
		value.setDataType(type);
		value = valueRepository.save(value);
		Long id = value.getId();
		switch (type) {
			case "string" -> {
				TableString row = stringRepository.findByValue_Id(id).orElseGet(TableString::new);
				row.setValue(value);
				row.setValueType((String) data);
				stringRepository.save(row);
			}
			case "date" -> {
				TableDate row = dateRepository.findByValue_Id(id).orElseGet(TableDate::new);
				row.setValue(value);
				row.setValueType((String) data);
				dateRepository.save(row);
			}
			case "number" -> {
				TableNumber row = numberRepository.findByValue_Id(id).orElseGet(TableNumber::new);
				row.setValue(value);
				row.setValueType(data == null ? null : ((Number) data).doubleValue());
				numberRepository.save(row);
			}
			case "boolean" -> {
				TableBoolean row = booleanRepository.findByValue_Id(id).orElseGet(TableBoolean::new);
				row.setValue(value);
				row.setValueType((Boolean) data);
				booleanRepository.save(row);
			}
			default -> throw new IllegalStateException("Unknown dataType " + type);
		}
		return value;
	}

	private void deleteTyped(Long valueId) {
		stringRepository.findByValue_Id(valueId).ifPresent(stringRepository::delete);
		dateRepository.findByValue_Id(valueId).ifPresent(dateRepository::delete);
		numberRepository.findByValue_Id(valueId).ifPresent(numberRepository::delete);
		booleanRepository.findByValue_Id(valueId).ifPresent(booleanRepository::delete);
	}

	private List<ValueDTO> toDtos(List<Value> values) {
		Map<Long, Object> data = readData(values);
		return values.stream().map(value -> {
			ValueDTO dto = new ValueDTO();
			dto.setId(value.getId());
			dto.setTablesId(value.getTables() != null ? value.getTables().getTablesId() : null);
			dto.setEntityId(value.getEntityId());
			dto.setAttributeId(value.getAttribute() != null ? value.getAttribute().getAttributeId() : null);
			dto.setDataType(value.getDataType());
			dto.setValue(data.get(value.getId()));
			return dto;
		}).toList();
	}

	static String normalizeType(String type) {
		String t = type == null ? "" : type.trim().toLowerCase(Locale.ROOT);
		if (!DATA_TYPES.contains(t)) {
			throw new IllegalArgumentException("dataType must be one of " + DATA_TYPES);
		}
		return t;
	}

	static String inferType(Object data) {
		if (data instanceof Number) {
			return "number";
		}
		if (data instanceof Boolean) {
			return "boolean";
		}
		return "string";
	}

	static Object checkData(String type, Object data) {
		if (data == null) {
			return null;
		}
		boolean ok = switch (type) {
			case "number" -> data instanceof Number;
			case "boolean" -> data instanceof Boolean;
			default -> data instanceof String; // string, date
		};
		if (!ok) {
			throw new IllegalArgumentException("value does not match dataType '" + type + "'");
		}
		return data;
	}
}
