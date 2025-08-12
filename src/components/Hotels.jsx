import { useState } from "react";
import useFetch from "../useFetch";

const Hotels = () => {
  const [successMessage, setSuccessMessage] = useState("");
  const { data, loading, error } = useFetch(
    "https://hotels-backend-three.vercel.app/hotels/"
  );

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://hotels-backend-three.vercel.app/hotels/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw "Failed to delete hotel";
      }

      const data = await response.json();

      if (data) {
        setSuccessMessage("Hotel deleted successfully");
        window.location.reload();
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };
  return data ? (
    <div>
      <h1>All Hotels</h1>
      {data.map((hotel) => (
        <li key={hotel._id}>
          {hotel.name}
          <button onClick={() => handleDelete(hotel._id)}>Delete</button>
        </li>
      ))}
      <p>{successMessage}</p>
    </div>
  ) : (
    loading && <p>Loading...</p>
  );
};

export default Hotels;
