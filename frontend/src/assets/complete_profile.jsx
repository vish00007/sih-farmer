import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

// Zod schema for validation
const profileSchema = z.object({
  location: z.string().min(1, "Location is required"),
  land_area: z.number().positive("Land area must be positive"),
  soil_type: z.string().min(1, "Select soil type"),
  irrigation_method: z.string().min(1, "Select irrigation method"),
  crops: z.array(z.string()).min(1, "Select at least one crop"),
  notes: z.string().optional(),
});

// Crop options
const cropOptions = ["Wheat", "Rice", "Maize", "Vegetables", "Sugarcane", "Cotton"];

export default function CompleteProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      location: "",
      land_area: 0,
      soil_type: "",
      irrigation_method: "",
      crops: [],
      notes: "",
    },
  });

  const selectedCrops = watch("crops");

  // Fetch existing profile if available
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    axios.get("http://localhost:5000/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        const profile = res.data.profile;
        if (profile) {
          setValue("location", profile.location || "");
          setValue("land_area", profile.land_area || 0);
          setValue("soil_type", profile.soil_type || "");
          setValue("irrigation_method", profile.irrigation_method || "");
          setValue("crops", profile.crops ? profile.crops.split(",") : []);
          setValue("notes", profile.notes || "");
        }
      })
      .catch(err => console.log(err));
  }, [navigate, setValue]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      // Join crops array into string for backend
      const payload = { ...data, crops: data.crops.join(",") };

      await axios.post("http://localhost:5000/profile", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Profile saved successfully!");
      navigate("/dashboard"); // Redirect after save
    } catch (err) {
      console.error(err);
      alert("Failed to save profile");
    } finally {
      setLoading(false);
    }
  };

  const toggleCrop = (crop) => {
    const current = watch("crops") || [];
    if (current.includes(crop)) {
      setValue("crops", current.filter(c => c !== crop), { shouldValidate: true });
    } else {
      setValue("crops", [...current, crop], { shouldValidate: true });
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('KrishMitra Profile Page Background Aerial.jpg')" }} // Replace with your background image
    >
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-green-700 mb-3 text-center">
          Complete Your Profile
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Provide details about yourself and your land to get AI-driven insights
        </p>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Location */}
          <div>
            <label className="font-medium">Location</label>
            <input
              {...register("location")}
              type="text"
              className="w-full border p-2 rounded mt-1"
            />
            {errors.location && <p className="text-red-500 text-sm">{errors.location.message}</p>}
          </div>

          {/* Land Area */}
          <div>
            <label className="font-medium">Land Area (acres/hectares)</label>
            <input
              {...register("land_area", { valueAsNumber: true })}
              type="number"
              step="0.01"
              className="w-full border p-2 rounded mt-1"
            />
            {errors.land_area && <p className="text-red-500 text-sm">{errors.land_area.message}</p>}
          </div>

          {/* Soil Type */}
          <div>
            <label className="font-medium">Soil Type</label>
            <select {...register("soil_type")} className="w-full border p-2 rounded mt-1">
              <option value="">Select soil type</option>
              <option value="Loamy">Loamy</option>
              <option value="Sandy">Sandy</option>
              <option value="Clay">Clay</option>
              <option value="Silty">Silty</option>
            </select>
            {errors.soil_type && <p className="text-red-500 text-sm">{errors.soil_type.message}</p>}
          </div>

          {/* Irrigation */}
          <div>
            <label className="font-medium">Irrigation Method</label>
            <select {...register("irrigation_method")} className="w-full border p-2 rounded mt-1">
              <option value="">Select irrigation</option>
              <option value="Drip">Drip</option>
              <option value="Sprinkler">Sprinkler</option>
              <option value="Flood">Flood</option>
            </select>
            {errors.irrigation_method && <p className="text-red-500 text-sm">{errors.irrigation_method.message}</p>}
          </div>

          {/* Crops (custom multi select) */}
          <div>
            <label className="font-medium">Crops Grown</label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {cropOptions.map((crop) => (
                <button
                  type="button"
                  key={crop}
                  onClick={() => toggleCrop(crop)}
                  className={`px-3 py-2 rounded border text-sm transition 
                    ${selectedCrops?.includes(crop)
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white hover:bg-gray-100 border-gray-300"
                    }`}
                >
                  {crop}
                </button>
              ))}
            </div>
            {errors.crops && <p className="text-red-500 text-sm mt-1">{errors.crops.message}</p>}
          </div>

          {/* Notes */}
          <div>
            <label className="font-medium">Optional Notes</label>
            <textarea {...register("notes")} className="w-full border p-2 rounded mt-1" rows={3} />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            {loading ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}
