import "./DepartmentTabs.css";

function DepartmentTabs({ departments, activeDepartment, onChange }) {
  return (
    <section className="department-tabs-section">
      <div className="container">
        <div className="department-tabs" aria-label="Shop for">
          {departments.map((department) => (
            <button
              key={department.id}
              type="button"
              className={`department-tab ${
                activeDepartment === department.name ? "active" : ""
              }`}
              aria-pressed={activeDepartment === department.name}
              onClick={() => onChange(department.name)}
            >
              {department.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DepartmentTabs;