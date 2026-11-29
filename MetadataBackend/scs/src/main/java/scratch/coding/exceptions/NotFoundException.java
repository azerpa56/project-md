package scratch.coding.exceptions;

public class NotFoundException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	public NotFoundException(String entity, Long id) {
		super(entity + " with id " + id + " not found");
	}

	public NotFoundException(String entity, String key) {
		super(entity + " '" + key + "' not found");
	}
}
