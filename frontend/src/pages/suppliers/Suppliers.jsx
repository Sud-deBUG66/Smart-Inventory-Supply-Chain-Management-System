import React, { useState } from "react";
import "./suppliers.css";
import { useTheme } from "@mui/material";
import {
  Add,
  Search,
  BusinessOutlined,
  PersonOutlined,
  EditOutlined,
  DeleteOutlined,
  Close,
  EmailOutlined,
  PhoneOutlined,
  LocationOnOutlined,
} from "@mui/icons-material";
import { suppliersData } from "../../dummyData";

function Suppliers() {
  const theme = useTheme();

  const [suppliers, setSuppliers] = useState(suppliersData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    name: "",
    company: "",
    email: "",
    phone: "",
    address: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(emptyForm);

  const activeSuppliers = suppliers.filter(
    (supplier) => supplier.status === "Active"
  ).length;

  const inactiveSuppliers = suppliers.filter(
    (supplier) => supplier.status === "Inactive"
  ).length;

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch =
      supplier.name.toLowerCase().includes(search.toLowerCase()) ||
      supplier.company.toLowerCase().includes(search.toLowerCase()) ||
      supplier.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || supplier.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const openAddModal = () => {
    setEditId(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (supplier) => {
    setEditId(supplier.id);
    setFormData({
      name: supplier.name,
      company: supplier.company,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address,
      status: supplier.status,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setSuppliers((prev) =>
        prev.map((supplier) =>
          supplier.id === editId ? { ...supplier, ...formData } : supplier
        )
      );
    } else {
      const newSupplier = {
        id: Date.now(),
        ...formData,
      };

      setSuppliers((prev) => [newSupplier, ...prev]);
    }

    setFormData(emptyForm);
    setEditId(null);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this supplier?"
    );

    if (!confirmed) return;

    setSuppliers((prev) => prev.filter((supplier) => supplier.id !== id));
  };

  return (
    <div className={`suppliers ${theme.palette.mode}`}>
      <div className="suppliersHeader">
        <div>
          <h1>Suppliers</h1>
          <p>Manage your suppliers and their contact information</p>
        </div>

        <button className="addSupplierButton" onClick={openAddModal}>
          <Add />
          Add Supplier
        </button>
      </div>

      <div className="supplierStats">
        <div className="supplierStatCard">
          <div className="supplierStatIcon total">
            <BusinessOutlined />
          </div>
          <div>
            <span>Total Suppliers</span>
            <h2>{suppliers.length}</h2>
          </div>
        </div>

        <div className="supplierStatCard">
          <div className="supplierStatIcon active">
            <PersonOutlined />
          </div>
          <div>
            <span>Active Suppliers</span>
            <h2>{activeSuppliers}</h2>
          </div>
        </div>

        <div className="supplierStatCard">
          <div className="supplierStatIcon inactive">
            <BusinessOutlined />
          </div>
          <div>
            <span>Inactive Suppliers</span>
            <h2>{inactiveSuppliers}</h2>
          </div>
        </div>
      </div>

      <div className="supplierListCard">
        <div className="supplierListHeader">
          <div>
            <h2>All Suppliers</h2>
            <p>View and manage your supplier details</p>
          </div>

          <div className="supplierFilters">
            <div className="supplierSearch">
              <Search />
              <input
                type="text"
                placeholder="Search suppliers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="supplierTableWrapper">
          <table className="supplierTable">
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Company</th>
                <th>Contact</th>
                <th>Address</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredSuppliers.length > 0 ? (
                filteredSuppliers.map((supplier) => (
                  <tr key={supplier.id}>
                    <td>
                      <div className="supplierNameCell">
                        <div className="supplierAvatar">
                          {supplier.name.charAt(0).toUpperCase()}
                        </div>
                        <span>{supplier.name}</span>
                      </div>
                    </td>

                    <td>{supplier.company}</td>

                    <td>
                      <div className="supplierContact">
                        <span>
                          <EmailOutlined />
                          {supplier.email}
                        </span>
                        <span>
                          <PhoneOutlined />
                          {supplier.phone}
                        </span>
                      </div>
                    </td>

                    <td>
                      <div className="supplierAddress">
                        <LocationOnOutlined />
                        {supplier.address}
                      </div>
                    </td>

                    <td>
                      <span
                        className={`supplierStatus ${supplier.status.toLowerCase()}`}
                      >
                        {supplier.status}
                      </span>
                    </td>

                    <td>
                      <div className="supplierActions">
                        <button
                          className="editSupplierButton"
                          onClick={() => openEditModal(supplier)}
                          aria-label={`Edit ${supplier.name}`}
                        >
                          <EditOutlined />
                        </button>

                        <button
                          className="deleteSupplierButton"
                          onClick={() => handleDelete(supplier.id)}
                          aria-label={`Delete ${supplier.name}`}
                        >
                          <DeleteOutlined />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="emptySuppliers">
                    No suppliers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div
          className="supplierModalOverlay"
          onClick={() => setShowModal(false)}
        >
          <div className="supplierModal" onClick={(e) => e.stopPropagation()}>
            <div className="supplierModalHeader">
              <div>
                <h2>
                  {editId !== null ? "Edit Supplier" : "Add New Supplier"}
                </h2>
                <p>Enter supplier contact information</p>
              </div>

              <button
                type="button"
                className="closeSupplierModal"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                <Close />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="supplierFormGrid">
                <div className="supplierFormItem">
                  <label>Supplier Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter supplier name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="supplierFormItem">
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Enter company name"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="supplierFormItem">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="supplierFormItem">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="supplierFormItem">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder="Enter supplier address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="supplierFormItem">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="supplierModalActions">
                <button
                  type="button"
                  className="cancelSupplierButton"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="saveSupplierButton">
                  {editId !== null ? "Update Supplier" : "Add Supplier"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Suppliers;
