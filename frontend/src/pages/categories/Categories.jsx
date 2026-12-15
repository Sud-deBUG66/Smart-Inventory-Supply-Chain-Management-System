import React, { useEffect, useState } from "react";
import "./categories.css";
import { useTheme } from "@mui/material";
import { Add, DeleteOutlined, CategoryOutlined } from "@mui/icons-material";
import API from "../../api/axios";

function Categories() {
  const theme = useTheme();

  const [categories, setCategories] = useState([]);

  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");

  const fetchCategories = async () => {
    try {
      const response = await API.get("/categories", {
        params: { business_id: 1 },
      });

      const formattedCategories = response.data.categories.map((category) => ({
        id: category.category_id,
        name: category.category_name,
        description: category.description || "No description",
      }));

      setCategories(formattedCategories);
    } catch (error) {
      console.error("Fetch Categories Error:", error);
      alert("Failed to load categories.");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();

    if (!categoryName.trim()) return;

    try {
      const categoryData = {
        business_id: 1,
        category_name: categoryName.trim(),
        description: description.trim(),
      };

      const response = await API.post("/categories", categoryData);

      alert(response.data.message);

      await fetchCategories();

      setCategoryName("");
      setDescription("");
    } catch (error) {
      console.error("Create Category Error:", error);

      alert(error.response?.data?.message || "Failed to create category.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      const response = await API.delete(`/categories/${id}`, {
        params: { business_id: 1 },
      });

      alert(response.data.message);

      await fetchCategories();
    } catch (error) {
      console.error("Delete Category Error:", error);

      alert(error.response?.data?.message || "Failed to delete category.");
    }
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
