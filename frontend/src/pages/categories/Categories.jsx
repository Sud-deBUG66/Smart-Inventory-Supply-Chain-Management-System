
import React, { useEffect, useState } from "react";
import "./categories.css";
import { useTheme } from "@mui/material";
import {
  Add,
  DeleteOutlined,
  CategoryOutlined,
  EditOutlined,
  Close,
} from "@mui/icons-material";
import API from "../../api/axios";

function Categories() {
  const theme = useTheme();

  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const response = await API.get("/categories", {
        params: { business_id: 1 },
      });

      const formattedCategories = response.data.categories.map(
        (category) => ({
          id: category.category_id,
          name: category.category_name,
          description: category.description || "No description",
        })
      );

      setCategories(formattedCategories);
    } catch (error) {
      console.error("Fetch Categories Error:", error);
      alert("Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const resetForm = () => {
    setCategoryName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      alert("Category name is required.");
      return;
    }

    try {
      const categoryData = {
        business_id: 1,
        category_name: categoryName.trim(),
        description: description.trim(),
      };

      let response;

      if (editingId) {
        response = await API.put(
          `/categories/${editingId}`,
          categoryData
        );
      } else {
        response = await API.post("/categories", categoryData);
      }

      alert(response.data.message);

      resetForm();
      await fetchCategories();
    } catch (error) {
      console.error("Save Category Error:", error);

      alert(
        error.response?.data?.message || "Failed to save category."
      );
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setCategoryName(category.name);
    setDescription(
      category.description === "No description"
        ? ""
        : category.description
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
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

      if (editingId === id) {
        resetForm();
      }

      await fetchCategories();
    } catch (error) {
      console.error("Delete Category Error:", error);

      alert(
        error.response?.data?.message || "Failed to delete category."
      );
    }
  };

  return (
    <div className={`categories ${theme.palette.mode}`}>
      <div className="categoriesHeader">
        <div>
          <h1 className="categoriesTitle">Categories</h1>
          <p className="categoriesSubtitle">
            Manage your product categories
          </p>
        </div>

        <div className="categoryCount">
          <CategoryOutlined />
          <span>{categories.length} Categories</span>
        </div>
      </div>

      <div className="categoryContent">
        <div className="categoryFormCard">
          <h3>
            {editingId ? "Edit Category" : "Add New Category"}
          </h3>

          <form onSubmit={handleSubmit}>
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

            <button
              type="submit"
              className="addCategoryButton"
              disabled={loading}
            >
              {editingId ? (
                <EditOutlined fontSize="small" />
              ) : (
                <Add fontSize="small" />
              )}
              {editingId ? "Update Category" : "Add Category"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancelCategoryButton"
                onClick={resetForm}
              >
                <Close fontSize="small" />
                Cancel
              </button>
            )}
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
                {loading ? (
                  <tr>
                    <td colSpan="3" className="emptyCategory">
                      Loading categories...
                    </td>
                  </tr>
                ) : categories.length > 0 ? (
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
                        <div className="categoryActions">
                          <button
                            type="button"
                            className="editCategoryButton"
                            onClick={() => handleEdit(category)}
                            aria-label={`Edit ${category.name}`}
                          >
                            <EditOutlined />
                          </button>

                          <button
                            type="button"
                            className="deleteCategoryButton"
                            onClick={() => handleDelete(category.id)}
                            aria-label={`Delete ${category.name}`}
                          >
                            <DeleteOutlined />
                          </button>
                        </div>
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
