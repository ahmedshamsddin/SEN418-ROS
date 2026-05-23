import { useEffect, useState } from "react";
import { categoryOptions } from "../data/fallbackData";
import { api } from "../services/api";

const emptyForm = {
  item_name: "",
  category_id: 1,
  description: "",
  price: "",
  image: "",
  availability: true
};

const emptyCategoryForm = {
  category_name: "",
  description: ""
};

export default function ManageMenu() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState(
    categoryOptions.map((category) => ({ ...category, description: "Sample category" }))
  );
  const [form, setForm] = useState(emptyForm);
  const [categoryForm, setCategoryForm] = useState(emptyCategoryForm);
  const [editingId, setEditingId] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [message, setMessage] = useState("");
  const [categoryMessage, setCategoryMessage] = useState("");

  function loadMenu() {
    api.getMenu().then(setItems).catch(() => setItems([]));
  }

  function loadCategories() {
    api.getCategories().then(setCategories).catch(() => {});
  }

  useEffect(() => {
    loadMenu();
    loadCategories();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.item_name || !form.description || !form.price || !form.image) {
      setMessage("Please complete all menu item fields.");
      return;
    }

    if (editingId) {
      await api.updateMenuItem(editingId, form);
      setMessage("Menu item updated.");
    } else {
      await api.addMenuItem(form);
      setMessage("Menu item added.");
    }
    setForm(emptyForm);
    setEditingId(null);
    loadMenu();
  }

  async function handleCategorySubmit(event) {
    event.preventDefault();
    setCategoryMessage("");
    if (!categoryForm.category_name || !categoryForm.description) {
      setCategoryMessage("Please complete category name and description.");
      return;
    }

    try {
      if (editingCategoryId) {
        await api.updateCategory(editingCategoryId, categoryForm);
        setCategoryMessage("Category updated.");
      } else {
        await api.addCategory(categoryForm);
        setCategoryMessage("Category added.");
      }
      setCategoryForm(emptyCategoryForm);
      setEditingCategoryId(null);
      loadCategories();
      loadMenu();
    } catch (err) {
      setCategoryMessage(err.message);
    }
  }

  function editItem(item) {
    setEditingId(item.item_id);
    setForm({
      item_name: item.item_name,
      category_id: item.category_id,
      description: item.description,
      price: item.price,
      image: item.image,
      availability: item.availability
    });
  }

  async function toggleAvailability(item) {
    await api.updateMenuItem(item.item_id, { ...item, availability: !item.availability });
    loadMenu();
  }

  async function deleteItem(itemId) {
    await api.deleteMenuItem(itemId);
    loadMenu();
  }

  function editCategory(category) {
    setEditingCategoryId(category.category_id);
    setCategoryForm({
      category_name: category.category_name,
      description: category.description
    });
  }

  async function deleteCategory(categoryId) {
    try {
      await api.deleteCategory(categoryId);
      setCategoryMessage("Category deleted.");
      loadCategories();
    } catch (err) {
      setCategoryMessage(err.message);
    }
  }

  return (
    <section className="container py-5">
      <div className="mb-4">
        <span className="text-uppercase fw-bold text-primary small">Manage menu</span>
        <h1 className="display-6 fw-bold">Add and edit meals</h1>
      </div>
      <div className="row g-4">
        <div className="col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
          <h2 className="h4">{editingId ? "Edit menu item" : "Add menu item"}</h2>
          {message ? <p className="alert alert-success">{message}</p> : null}
          <form onSubmit={handleSubmit}>
            <label className="form-label">Item name</label>
            <input className="form-control" value={form.item_name} onChange={(e) => setForm({ ...form, item_name: e.target.value })} />
            <label className="form-label mt-3">Category</label>
            <select className="form-select" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: Number(e.target.value) })}>
              {categories.map((category) => (
                <option value={category.category_id} key={category.category_id}>{category.category_name}</option>
              ))}
            </select>
            <label className="form-label mt-3">Description</label>
            <textarea className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <label className="form-label mt-3">Price</label>
            <input className="form-control" type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <label className="form-label mt-3">Image URL</label>
            <input className="form-control" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            <label className="form-check mt-3">
              <input className="form-check-input" type="checkbox" checked={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.checked })} />
              <span className="form-check-label">
              Available
              </span>
            </label>
            <button className="btn btn-primary w-100 mt-3" type="submit">{editingId ? "Save Changes" : "Add Item"}</button>
          </form>
          </div>
        </div>
        </div>
        <div className="col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
          <h2 className="h4">{editingCategoryId ? "Edit category" : "Manage categories"}</h2>
          {categoryMessage ? <p className="alert alert-success">{categoryMessage}</p> : null}
          <form onSubmit={handleCategorySubmit}>
            <label className="form-label">Category name</label>
            <input
              className="form-control"
              value={categoryForm.category_name}
              onChange={(e) => setCategoryForm({ ...categoryForm, category_name: e.target.value })}
              placeholder="Example: salads"
            />
            <label className="form-label mt-3">Description</label>
            <textarea
              className="form-control"
              value={categoryForm.description}
              onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
              placeholder="Short category description"
            />
            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-primary flex-fill" type="submit">
                {editingCategoryId ? "Save Category" : "Add Category"}
              </button>
              {editingCategoryId ? (
                <button
                  className="btn btn-outline-dark"
                  type="button"
                  onClick={() => {
                    setEditingCategoryId(null);
                    setCategoryForm(emptyCategoryForm);
                  }}
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </form>
          <div className="table-responsive mt-4">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.category_id}>
                    <td>
                      <strong className="text-capitalize">{category.category_name}</strong>
                      <small className="d-block text-secondary">{category.description}</small>
                    </td>
                    <td>
                      <div className="btn-group btn-group-sm" role="group" aria-label={`${category.category_name} actions`}>
                        <button className="btn btn-outline-dark" type="button" onClick={() => editCategory(category)}>Edit</button>
                        <button className="btn btn-outline-danger" type="button" onClick={() => deleteCategory(category.category_id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </div>
        </div>
        </div>
        <div className="col-12">
        <div className="card shadow-sm">
          <div className="card-body">
          <h2 className="h4">Menu items</h2>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Item</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.item_id}>
                    <td>{item.item_name}</td>
                    <td>{item.category}</td>
                    <td>${Number(item.price).toFixed(2)}</td>
                    <td><span className={item.availability ? "badge text-bg-success" : "badge text-bg-danger"}>{item.availability ? "Available" : "Unavailable"}</span></td>
                    <td>
                      <div className="btn-group btn-group-sm" role="group" aria-label={`${item.item_name} actions`}>
                      <button className="btn btn-outline-dark" type="button" onClick={() => editItem(item)}>Edit</button>
                      <button className="btn btn-outline-secondary" type="button" onClick={() => toggleAvailability(item)}>Toggle</button>
                      <button className="btn btn-outline-danger" type="button" onClick={() => deleteItem(item.item_id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
