// Renders a page JSON built by the backend from the EAV tables:
// { app_name, sections: [{ section_name, elements: [{ element_id, element_name, element_children, attributes }] }] }

// HTML attribute names that React spells differently
const REACT_ATTRIBUTE_NAMES = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
};

// Elements that cannot have children in React
const VOID_ELEMENTS = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'source', 'area', 'col', 'wbr']);

// Tags that must never come from page data
const BLOCKED_ELEMENTS = new Set(['script', 'iframe', 'object', 'embed', 'base']);

// Tag names allowed as element_name (letters, digits, dashes)
const VALID_TAG = /^[a-zA-Z][a-zA-Z0-9-]*$/;

function toProps(attributes) {
  const props = {};
  let innerText = null;
  (attributes || []).forEach(({ attribute_name, attribute_value }) => {
    if (!attribute_name) return;
    if (attribute_name === 'innerText') {
      innerText = attribute_value;
    } else if (attribute_name.toLowerCase().startsWith('on') || attribute_name === 'dangerouslySetInnerHTML') {
      // event handlers / raw HTML from data would allow script injection: ignore them
    } else {
      props[REACT_ATTRIBUTE_NAMES[attribute_name] || attribute_name] = attribute_value;
    }
  });
  return { props, innerText };
}

function renderElements(elements) {
  return (elements || []).map((element) => {
    const { element_id, element_name: ElementTag, element_children, attributes } = element;
    if (!ElementTag || !VALID_TAG.test(ElementTag) || BLOCKED_ELEMENTS.has(ElementTag.toLowerCase())) {
      return null;
    }
    const { props, innerText } = toProps(attributes);

    if (VOID_ELEMENTS.has(ElementTag)) {
      return <ElementTag key={element_id} {...props} />;
    }

    return (
      <ElementTag key={element_id} {...props}>
        {renderElements(element_children)}
        {innerText}
      </ElementTag>
    );
  });
}

export default function PageRenderer({ page }) {
  return (
    <div>
      {page.sections.map((section) => (
        <section key={section.section_name} data-section={section.section_name}>
          {renderElements(section.elements)}
        </section>
      ))}
    </div>
  );
}
