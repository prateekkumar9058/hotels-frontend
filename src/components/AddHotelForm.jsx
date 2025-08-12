import { useState } from "react";
import useFetch from "../useFetch";

const AddHotelForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    location: "",
    rating: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: "",
    isParkingAvailable: "",
    isWifiAvailable: "",
    isPoolAvailable: "",
    isSpaAvailable: "",
    isRestaurantAvailable: "",
    photos: "",
  });

  const changeHandler = (event) => {
    const { checked, id, value } = event.target;
    if (
      id === "isParkingAvailable" ||
      id === "reservationsNeeded" ||
      id === "isWifiAvailable" ||
      id === "isPoolAvailable" ||
      id === "isSpaAvailable" ||
      id === "isRestaurantAvailable"
    ) {
      if (checked) {
        setFormData((prevState) => ({
          ...prevState,
          [id]: value === "Yes" ? true : false,
        }));
      }
    } else {
      setFormData((prevState) => ({ ...prevState, [id]: value }));
    }
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    console.log(formData);

    try {
      const response = await fetch(
        "https://hotels-backend-three.vercel.app/hotels",
        {
          method: "POST",
          body: JSON.stringify(formData),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add new hotel.");
      }

      const data = await response.json();
      console.log("Saved data", data);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  return (
    <div>
      <h1>Add New Hotel</h1>
      <form onSubmit={submitHandler}>
        <label htmlFor="name">Name: </label>
        <br />
        <input
          onChange={changeHandler}
          type="text"
          id="name"
          value={formData.name}
        />{" "}
        <br /> <br />
        <label htmlFor="category">Category: </label>
        <br />
        <select onChange={changeHandler} id="category">
          <option value="">Select</option>
          <option value="Budget">Budget</option>
          <option value="Mid-Range">Mid-Range</option>
          <option value="Luxury">Luxury</option>
          <option value="Boutique">Boutique</option>
          <option value="Resort">Resort</option>
          <option value="Other">Other</option>
        </select>{" "}
        <br /> <br />
        <label htmlFor="location">Location: </label>
        <br />
        <input
          onChange={changeHandler}
          type="text"
          id="location"
          value={formData.location}
        />{" "}
        <br /> <br />
        <label htmlFor="rating">Rating: </label>
        <br />
        <input
          onChange={changeHandler}
          type="number"
          id="rating"
          value={formData.rating}
        />{" "}
        <br /> <br />
        <label htmlFor="website">Website: </label>
        <br />
        <input
          onChange={changeHandler}
          type="text"
          id="website"
          value={formData.website}
        />{" "}
        <br /> <br />
        <label htmlFor="phoneNumber">Phone Number: </label>
        <br />
        <input
          onChange={changeHandler}
          type="text"
          id="phoneNumber"
          value={formData.phoneNumber}
        />{" "}
        <br /> <br />
        <label htmlFor="checkInTime">Check-in Time: </label>
        <br />
        <input
          onChange={changeHandler}
          type="text"
          id="checkInTime"
          value={formData.checkInTime}
        />{" "}
        <br /> <br />
        <label htmlFor="checkOutTime">Check-out Time: </label>
        <br />
        <input
          onChange={changeHandler}
          type="text"
          id="checkOutTime"
          value={formData.checkOutTime}
        />{" "}
        <br /> <br />
        <label htmlFor="amenities">Amenities: </label>
        <br />
        <input
          onChange={changeHandler}
          type="text"
          id="amenities"
          value={formData.amenities}
        />{" "}
        <br /> <br />
        <label htmlFor="priceRange">Price Range: </label>
        <br />
        <select onChange={changeHandler} id="priceRange">
          <option value="">Select</option>
          <option value="$$(11-30)">$$(11-30)</option>
          <option value="$$$(31-60)">$$$(31-60)</option>
          <option value="$$$$(61+)">$$$$(61+)</option>
          <option value="Other">Other</option>
        </select>{" "}
        <br /> <br />
        <label htmlFor="reservationsNeeded">Reservation Needed: </label>
        <br />
        <input
          onChange={changeHandler}
          type="checkbox"
          name="reservationsNeeded"
          id="reservationsNeeded"
          value="Yes"
        />
        Yes
        <input
          onChange={changeHandler}
          type="checkbox"
          name="reservationsNeeded"
          id="reservationsNeeded"
          value="No"
        />
        No <br /> <br />
        <label htmlFor="isParkingAvailable">Is Parking Available?</label>
        <br />
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isParkingAvailable"
          id="isParkingAvailable"
          value="Yes"
        />
        Yes
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isParkingAvailable"
          id="isParkingAvailable"
          value="No"
        />
        No <br /> <br />
        <label htmlFor="isWifiAvailable">Is Wifi Available? </label>
        <br />
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isWifiAvailable"
          id="isWifiAvailable"
          value="Yes"
        />
        Yes
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isWifiAvailable"
          id="isWifiAvailable"
          value="No"
        />
        No <br /> <br />
        <label htmlFor="isPoolAvailable">Is Pool Available? </label>
        <br />
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isPoolAvailable"
          id="isPoolAvailable"
          value="Yes"
        />
        Yes
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isPoolAvailable"
          id="isPoolAvailable"
          value="No"
        />
        No <br /> <br />
        <label htmlFor="isSpaAvailable">Is Spa Available? </label>
        <br />
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isSpaAvailable"
          id="isSpaAvailable"
          value="Yes"
        />
        Yes
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isSpaAvailable"
          id="isSpaAvailable"
          value="No"
        />
        No <br /> <br />
        <label htmlFor="isRestaurantAvailable">Is Restaurant Available? </label>
        <br />
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isRestaurantAvailable"
          id="isRestaurantAvailable"
          value="Yes"
        />
        Yes
        <input
          onChange={changeHandler}
          type="checkbox"
          name="isRestaurantAvailable"
          id="isRestaurantAvailable"
          value="No"
        />
        No <br /> <br />
        <label htmlFor="photos">Photos: </label>
        <br />
        <input
          onChange={changeHandler}
          type="text"
          id="photos"
          value={formData.photos}
        />{" "}
        <br /> <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddHotelForm;
