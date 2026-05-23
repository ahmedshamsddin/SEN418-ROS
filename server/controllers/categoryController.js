import { categories, menuItems } from "../data/mockData.js";

export function getCategories(_req, res) {
  res.json(categories);
}

export function createCategory(req, res) {
  const { category_name, description } = req.body;
  if (!category_name || !description) {
    return res.status(400).json({ message: "Category name and description are required." });
  }

  const exists = categories.some(
    (category) => category.category_name.toLowerCase() === category_name.toLowerCase()
  );
  if (exists) {
    return res.status(409).json({ message: "Category already exists." });
  }

  const category = {
    category_id: categories.length ? Math.max(...categories.map((item) => item.category_id)) + 1 : 1,
    category_name: category_name.toLowerCase(),
    description
  };

  categories.push(category);
  res.status(201).json(category);
}

export function updateCategory(req, res) {
  const categoryId = Number(req.params.id);
  const category = categories.find((item) => item.category_id === categoryId);

  if (!category) {
    return res.status(404).json({ message: "Category not found." });
  }

  const { category_name, description } = req.body;
  if (category_name) category.category_name = category_name.toLowerCase();
  if (description) category.description = description;

  res.json(category);
}

export function deleteCategory(req, res) {
  const categoryId = Number(req.params.id);
  const index = categories.findIndex((item) => item.category_id === categoryId);

  if (index === -1) {
    return res.status(404).json({ message: "Category not found." });
  }

  const categoryInUse = menuItems.some((item) => item.category_id === categoryId);
  if (categoryInUse) {
    return res.status(409).json({ message: "Cannot delete a category that has menu items." });
  }

  const [removed] = categories.splice(index, 1);
  res.json({ message: "Category deleted.", category: removed });
}
