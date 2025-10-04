// Validation function
 export const validateEmail = (email) => {
    if (!email.trim()) {
      return "Email is required.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  export const validatePassword = (password) => {
    if (!password) {
      return "Password is required.";
    }
    
    if (password.length < 8) {
      return "Password must be at least 8 characters long.";
    }

    if(!/(?=,*[a-z])/.test(password)) {
      return "Password must contain at least one lowercase letter.";
    }

    if(!/(?=,*[A-Z])/.test(password)) {
      return "Password must contain at least one uppercase letter.";
    }

    if(!/(?=,*[0-9])/.test(password)) {
      return "Password must contain at least one number.";
    }
    
    return "";
  }

  export const validateAvatar = (file) => {
    if (!file) {
      return "";
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      return "Invalid file type. Please upload a JPEG, PNG, or GIF image.";
    }

    if (file.size > 5 * 1024 * 1024) { // 2MB limit
      return "Avatar image must be less than 5MB.";
    }

    return "";
  }

  export const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };