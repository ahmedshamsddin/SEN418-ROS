import { categoryName, menuItems } from "../data/mockData.js";

function withCategoryName(item) {
  return { ...item, category: categoryName(item.category_id) };
}

export function getMenu(req, res) {
  const { category, search } = req.query;
  let items = menuItems.map(withCategoryName);

  if (category && category !== "all") {
    items = items.filter((item) => item.category === category.toLowerCase());
  }

  if (search) {
    const term = search.toLowerCase();
    items = items.filter(
      (item) =>
        item.item_name.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
    );
  }

  return res.json(items);
}

export function createMenuItem(req, res) {
  const { item_name, category_id, description, price, availability = true, image } = req.body;
  if (!item_name || !category_id || !description || !price || !image) {
    return res.status(400).json({ message: "All menu item fields are required." });
  }

  const item = {
    item_id: menuItems.length ? Math.max(...menuItems.map((menuItem) => menuItem.item_id)) + 1 : 1,
    item_name,
    category_id: Number(category_id),
    description,
    price: Number(price),
    availability: Boolean(availability),
    image
  };

  menuItems.push(item);
  return res.status(201).json(withCategoryName(item));
}

export function updateMenuItem(req, res) {
  const itemId = Number(req.params.id);
  const index = menuItems.findIndex((item) => item.item_id === itemId);
  if (index === -1) {
    return res.status(404).json({ message: "Menu item not found." });
  }

  menuItems[index] = {
    ...menuItems[index],
    ...req.body,
    item_id: itemId,
    category_id: Number(req.body.category_id ?? menuItems[index].category_id),
    price: Number(req.body.price ?? menuItems[index].price),
    availability: Boolean(req.body.availability)
  };

  return res.json(withCategoryName(menuItems[index]));
}

export function deleteMenuItem(req, res) {
  const itemId = Number(req.params.id);
  const index = menuItems.findIndex((item) => item.item_id === itemId);
  if (index === -1) {
    return res.status(404).json({ message: "Menu item not found." });
  }

  const [removed] = menuItems.splice(index, 1);
  return res.json({ message: "Menu item deleted.", item: removed });
}
