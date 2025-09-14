import React, { useEffect, useState } from "react";
import { classAPI } from "../services/api";
import Swal from "sweetalert2";

const ClassManagement = () => {
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    code: "",
    maxStudents: "",
    tenantId: "",
    instructorId: "",
  });
  const [editingId, setEditingId] = useState(null); // Track class being edited

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await classAPI.getAllClasses();
      setClasses(response.data);
    } catch (error) {
      Swal.fire("Error!", "Failed to fetch classes.", "error");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      maxStudents: Number(formData.maxStudents),
      tenantId: Number(formData.tenantId),
      instructorId: Number(formData.instructorId),
    };

    try {
      if (editingId) {
        // Update class
        await classAPI.updateClass(editingId, payload);
        Swal.fire("Success!", "Class updated successfully!", "success");
      } else {
        // Create new class
        await classAPI.createClass(payload);
        Swal.fire("Success!", "Class created successfully!", "success");
      }
      fetchClasses();
      resetForm();
    } catch (error) {
      Swal.fire("Error!", "Failed to save class.", "error");
    }
  };

  const handleEditClass = (cls) => {
    setEditingId(cls.id);
    setFormData({
      name: cls.name,
      description: cls.description,
      code: cls.code,
      maxStudents: cls.maxStudents,
      tenantId: cls.tenantId,
      instructorId: cls.instructorId,
    });
  };

  const handleDeleteClass = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This class will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await classAPI.deleteClass(id);
          Swal.fire("Deleted!", "Class has been deleted.", "success");
          fetchClasses();
        } catch (error) {
          Swal.fire("Error!", "Failed to delete class.", "error");
        }
      }
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: "",
      description: "",
      code: "",
      maxStudents: "",
      tenantId: "",
      instructorId: "",
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Class Management</h2>

      {/* Create / Edit Class Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 mb-8"
      >
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Class Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border rounded-lg p-2 w-full"
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />
          <input
            type="text"
            name="code"
            placeholder="Code"
            value={formData.code}
            onChange={handleChange}
            required
            className="border rounded-lg p-2 w-full"
          />
          <input
            type="number"
            name="maxStudents"
            placeholder="Max Students"
            value={formData.maxStudents}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />
          <input
            type="number"
            name="tenantId"
            placeholder="Tenant ID"
            value={formData.tenantId}
            onChange={handleChange}
            required
            className="border rounded-lg p-2 w-full"
          />
          <input
            type="number"
            name="instructorId"
            placeholder="Instructor ID"
            value={formData.instructorId}
            onChange={handleChange}
            required
            className="border rounded-lg p-2 w-full"
          />
        </div>
        <div className="flex gap-4 mt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            {editingId ? "Update Class" : "Create Class"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Existing Classes */}
      <h3 className="text-xl font-semibold mb-4">Existing Classes</h3>
      {classes.length > 0 ? (
        <ul className="space-y-3">
          {classes.map((c) => (
            <li
              key={c.id}
              className="bg-gray-100 p-4 rounded-lg flex justify-between items-center"
            >
              <div>
                <p className="font-bold">
                  {c.name} ({c.code})
                </p>
                <p className="text-sm text-gray-600">
                  Instructor: {c.instructor?.username || "N/A"}
                </p>
                <p className="text-sm text-gray-500">
                  Max Students: {c.maxStudents}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditClass(c)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteClass(c.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600">No classes available.</p>
      )}
    </div>
  );
};

export default ClassManagement;
