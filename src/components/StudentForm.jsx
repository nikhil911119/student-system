import React, { useState } from "react";
import InputField from "./InputField";

export default function StudentForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    citizenship: "",
    permanent: {
      province: "",
      district: "",
      municipality: "",
      ward: "",
      tole: "",
    },
    temporary: {
      province: "",
      district: "",
      municipality: "",
      ward: "",
      tole: "",
    },
  });

  const handleChange = (e, type = null) => {
    const { name, value } = e.target;
    if (type) {
      setFormData({
        ...formData,
        [type]: { ...formData[type], [name]: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Convert addresses into array with type
    const studentData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      citizenship: formData.citizenship,
      addresses: [
        { ...formData.permanent, addressType: "Permanent" },
        { ...formData.temporary, addressType: "Temporary" },
      ],
    };
    onAdd(studentData);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      citizenship: "",
      permanent: {
        province: "",
        district: "",
        municipality: "",
        ward: "",
        tole: "",
      },
      temporary: {
        province: "",
        district: "",
        municipality: "",
        ward: "",
        tole: "",
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Student Info */}
      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <InputField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <InputField
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <InputField
          label="Citizenship"
          name="citizenship"
          value={formData.citizenship}
          onChange={handleChange}
        />
      </div>

      {/* Permanent Address */}
      <div className="border p-4 rounded">
        <h2 className="font-semibold mb-2">Permanent Address</h2>
        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Province"
            name="province"
            value={formData.permanent.province}
            onChange={(e) => handleChange(e, "permanent")}
          />
          <InputField
            label="District"
            name="district"
            value={formData.permanent.district}
            onChange={(e) => handleChange(e, "permanent")}
          />
          <InputField
            label="Municipality"
            name="municipality"
            value={formData.permanent.municipality}
            onChange={(e) => handleChange(e, "permanent")}
          />
          <InputField
            label="Ward"
            name="ward"
            value={formData.permanent.ward}
            onChange={(e) => handleChange(e, "permanent")}
          />
          <InputField
            label="Tole"
            name="tole"
            value={formData.permanent.tole}
            onChange={(e) => handleChange(e, "permanent")}
          />
        </div>
      </div>

      {/* Temporary Address */}
      <div className="border p-4 rounded">
        <h2 className="font-semibold mb-2">Temporary Address</h2>
        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Province"
            name="province"
            value={formData.temporary.province}
            onChange={(e) => handleChange(e, "temporary")}
          />
          <InputField
            label="District"
            name="district"
            value={formData.temporary.district}
            onChange={(e) => handleChange(e, "temporary")}
          />
          <InputField
            label="Municipality"
            name="municipality"
            value={formData.temporary.municipality}
            onChange={(e) => handleChange(e, "temporary")}
          />
          <InputField
            label="Ward"
            name="ward"
            value={formData.temporary.ward}
            onChange={(e) => handleChange(e, "temporary")}
          />
          <InputField
            label="Tole"
            name="tole"
            value={formData.temporary.tole}
            onChange={(e) => handleChange(e, "temporary")}
          />
        </div>
      </div>
      <div className="flex align-middle justify-end">
        <button
          type="submit"
          className=" text-black"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
