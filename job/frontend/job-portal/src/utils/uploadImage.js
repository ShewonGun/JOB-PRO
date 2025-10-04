import axios from "axios";

const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "job-portal");

  const res = await axios.post("https://api.cloudinary.com/v1_1/dhvmumahy/image/upload", formData);

  return { imageUrl: res.data.secure_url };  // Return object with imageUrl key
};

export default uploadImage;

