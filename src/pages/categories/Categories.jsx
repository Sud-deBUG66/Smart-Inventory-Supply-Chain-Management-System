import React, { useState } from "react";
import "./categories.css";
import { useTheme } from "@mui/material";
import { Add, DeleteOutlined, CategoryOutlined } from "@mui/icons-material";
import { categoriesData } from "../../dummyData";

function Categories() {
  const theme = useTheme();

  const [categories, setCategories] = useState(categoriesData);

  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");

  const handleAddCategory = (e) => {
    e.preventDefault();

    if (!categoryName.trim()) return;

    const newCategory = {
      id: Date.now(),
      name: categoryName.trim(),
      description: description.trim() || "No description",
    };

    setCategories([...categories, newCategory]);
    setCategoryName("");
    setDescription("");
  };

  const handleDelete = (id) => {
    setCategories(categories.filter((category) => category.id !== id));
  };

  return (
    <div className={`categories ${theme.palette.mode}`}>
      <div className="categoriesHeader">
        <div>
          <h1 className="categoriesTitle">Categories</h1>
          <p className="categoriesSubtitle">Manage your product categories</p>
        </div>

        <div className="categoryCount">
          <CategoryOutlined />
          <span>{categories.length} Categories</span>
        </div>
      </div>

      <div className="categoryContent">
        <div className="categoryFormCard">
          <h3>Add New Category</h3>

          <form onSubmit={handleAddCategory}>
            <div className="categoryFormItem">
              <label>Category Name</label>
              <input
                type="text"
                placeholder="Enter category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
              />
            </div>

            <div className="categoryFormItem">
              <label>Description</label>
              <input
                type="text"
                placeholder="Enter category description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button type="submit" className="addCategoryButton">
              <Add fontSize="small" />
              Add Category
            </button>
          </form>
        </div>

        <div className="categoryListCard">
          <div className="categoryListHeader">
            <h3>All Categories</h3>
            <span>{categories.length} Total</span>
          </div>

          <div className="categoryTableWrapper">
            <table className="categoryTable">
              <thead>
                <tr>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.length > 0 ? (
                  categories.map((category) => (
                    <tr key={category.id}>
                      <td>
                        <div className="categoryNameCell">
                          <CategoryOutlined />
                          {category.name}
                        </div>
                      </td>
                      <td>{category.description}</td>
                      <td>
                        <button
                          type="button"
                          className="deleteCategoryButton"
                          onClick={() => handleDelete(category.id)}
                          aria-label={`Delete ${category.name}`}
                        >
                          <DeleteOutlined />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="emptyCategory">
                      No categories found. Add your first category.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Categories;
